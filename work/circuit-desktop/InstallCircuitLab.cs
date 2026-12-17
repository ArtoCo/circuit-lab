using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Circuit Lab Setup")]
[assembly: AssemblyProduct("Circuit Lab")]
[assembly: AssemblyCompany("AC Portfolio")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

internal static class InstallCircuitLab
{
    private const string Product = "Circuit Lab";
    private const string Marker = "app.artoco.circuitlab";
    private const string UninstallKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\ACPortfolio.CircuitLab";
    private const string Uninstaller = "Uninstall Circuit Lab.exe";
    private const string PayloadMarker = "CLABSETUPWIN64V1";
    private const int FooterSize = 64;
    private static readonly string Installer = Assembly.GetExecutingAssembly().Location;
    private static readonly string Programs = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs");
    private static readonly string Destination = Path.Combine(Programs, Product);
    private static readonly string Shortcut = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), Product + ".lnk");

    [STAThread]
    private static int Main(string[] args)
    {
        if (args.Length == 1 && args[0] == "--verify")
        {
            try { using (var package = new Payload(Installer)) package.CopyTo(Stream.Null, Stream.Null); return 0; }
            catch { return 1; }
        }

        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        try
        {
            if (args.Length == 1 && args[0] == "--uninstall")
            {
                StartUninstall();
            }
            else if (args.Length == 2 && args[0] == "--remove")
            {
                FinishUninstall(Int32.Parse(args[1]));
            }
            else
            {
                using (var package = new Payload(Installer)) { }
                using (var window = new SetupWindow()) Application.Run(window);
            }
            return 0;
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, Product, MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }

    private sealed class Payload : IDisposable
    {
        private readonly FileStream file;
        private readonly long decoderLength;
        private readonly long archiveLength;
        private readonly byte[] expectedHash;
        public readonly long StubLength;

        public Payload(string filename)
        {
            file = File.OpenRead(filename);
            try
            {
                file.Seek(-FooterSize, SeekOrigin.End);
                using (var footer = new BinaryReader(file, Encoding.ASCII, true))
                {
                    if (Encoding.ASCII.GetString(footer.ReadBytes(16)) != PayloadMarker)
                        throw new InvalidDataException("This copy of Circuit Lab Setup is incomplete.");
                    decoderLength = footer.ReadInt64();
                    archiveLength = footer.ReadInt64();
                    expectedHash = footer.ReadBytes(32);
                }
                StubLength = file.Length - FooterSize - decoderLength - archiveLength;
                if (decoderLength <= 0 || archiveLength <= 0 || StubLength <= 0)
                    throw new InvalidDataException("The installer payload is invalid.");
            }
            catch { file.Dispose(); throw; }
        }

        public void CopyTo(Stream decoder, Stream archive)
        {
            file.Position = StubLength;
            using (var hash = SHA256.Create())
            {
                CopyBytes(file, decoder, decoderLength, hash);
                CopyBytes(file, archive, archiveLength, hash);
                hash.TransformFinalBlock(new byte[0], 0, 0);
                for (int i = 0; i < expectedHash.Length; i++)
                    if (hash.Hash[i] != expectedHash[i]) throw new InvalidDataException("The installer file did not pass its integrity check.");
            }
        }

        public void WriteUninstaller(string name)
        {
            file.Position = 0;
            using (var output = File.Create(name)) CopyBytes(file, output, StubLength, null);
        }

        public void Dispose() { file.Dispose(); }
    }

    private static void CopyBytes(Stream input, Stream output, long remaining, HashAlgorithm hash)
    {
        var buffer = new byte[1024 * 1024];
        while (remaining > 0)
        {
            int read = input.Read(buffer, 0, (int)Math.Min(buffer.Length, remaining));
            if (read == 0) throw new EndOfStreamException("The installer file ended unexpectedly.");
            if (hash != null) hash.TransformBlock(buffer, 0, read, buffer, 0);
            output.Write(buffer, 0, read);
            remaining -= read;
        }
    }

    private static bool IsOurInstallation(string directory)
    {
        return Directory.Exists(directory) && (File.GetAttributes(directory) & FileAttributes.ReparsePoint) == 0 &&
            File.Exists(Path.Combine(directory, ".circuit-lab")) && File.ReadAllText(Path.Combine(directory, ".circuit-lab")) == Marker;
    }

    private static void RemoveFolder(string parent, string directory)
    {
        var full = Path.GetFullPath(directory);
        if (!String.Equals(Path.GetDirectoryName(full), Path.GetFullPath(parent), StringComparison.OrdinalIgnoreCase))
            throw new IOException("The installation folder could not be verified.");
        if (Directory.Exists(full) && (File.GetAttributes(full) & FileAttributes.ReparsePoint) == 0) Directory.Delete(full, true);
    }

    private static string Quote(string value) { return "\"" + value + "\""; }

    private static void Install(Action<string> status)
    {
        using (var mutex = new Mutex(false, "ACPortfolio.CircuitLab.Setup"))
        {
            bool acquired;
            try { acquired = mutex.WaitOne(0); }
            catch (AbandonedMutexException) { acquired = true; }
            if (!acquired) throw new IOException("Circuit Lab Setup is already running.");
            try { InstallFiles(status); }
            finally { mutex.ReleaseMutex(); }
        }
    }

    private static void InstallFiles(Action<string> status)
    {
        Directory.CreateDirectory(Programs);
        if (Directory.Exists(Destination) && !IsOurInstallation(Destination))
            throw new IOException("The Circuit Lab folder already contains another application.");

        string work = Path.Combine(Programs, ".CircuitLab-" + Guid.NewGuid().ToString("N"));
        string unpacked = Path.Combine(work, "app");
        string previous = Path.Combine(work, "previous");
        string archive = Path.Combine(work, "app.7z");
        string decoder = Path.Combine(work, "7za.exe");
        Directory.CreateDirectory(unpacked);

        try
        {
            using (var payload = new Payload(Installer))
            {
                status("Checking the included offline files…");
                using (var tool = File.Create(decoder))
                using (var bundle = File.Create(archive)) payload.CopyTo(tool, bundle);

                status("Installing the workbench and Arduino tools…");
                var unpack = new ProcessStartInfo(decoder, "x -y -bso0 -bsp0 " + Quote("-o" + unpacked) + " " + Quote(archive))
                {
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardError = true
                };
                using (Process process = Process.Start(unpack))
                {
                    string error = process.StandardError.ReadToEnd();
                    process.WaitForExit();
                    if (process.ExitCode != 0) throw new IOException("Circuit Lab could not extract its offline files. " + error.Trim());
                }
                if (!File.Exists(Path.Combine(unpacked, Product + ".exe")) ||
                    !File.Exists(Path.Combine(unpacked, "resources", "arduino", "bin", "arduino-cli.exe")))
                    throw new InvalidDataException("The extracted package is missing an application or compiler file.");
                File.WriteAllText(Path.Combine(unpacked, ".circuit-lab"), Marker);
                payload.WriteUninstaller(Path.Combine(unpacked, Uninstaller));
                WriteExtractorLicenses(unpacked);
            }

            // Chromium needs its AppContainer processes to read the installed runtime files.
            DirectorySecurity access = Directory.GetAccessControl(unpacked);
            access.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier("S-1-15-2-1"), FileSystemRights.ReadAndExecute,
                InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            Directory.SetAccessControl(unpacked, access);

            if (Directory.Exists(Destination)) Directory.Move(Destination, previous);
            try { Directory.Move(unpacked, Destination); }
            catch
            {
                if (Directory.Exists(previous)) Directory.Move(previous, Destination);
                throw;
            }
            RegisterApplication();
        }
        finally
        {
            if (!Directory.Exists(previous) || IsOurInstallation(Destination))
            {
                try { RemoveFolder(Programs, work); } catch (IOException) { } catch (UnauthorizedAccessException) { }
            }
        }
    }

    private static void WriteExtractorLicenses(string installDirectory)
    {
        string licenses = Path.Combine(installDirectory, "licenses");
        Directory.CreateDirectory(licenses);
        foreach (string name in new[] { "7-Zip-LICENSE.txt", "7-Zip-COPYING.txt" })
        {
            using (Stream source = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
            using (Stream destination = File.Create(Path.Combine(licenses, name))) source.CopyTo(destination);
        }
    }

    private static void RegisterApplication()
    {
        string application = Path.Combine(Destination, Product + ".exe");
        using (RegistryKey entry = Registry.CurrentUser.CreateSubKey(UninstallKey))
        {
            entry.SetValue("DisplayName", Product);
            entry.SetValue("Publisher", "AC Portfolio");
            entry.SetValue("DisplayVersion", "1.0.0");
            entry.SetValue("DisplayIcon", application + ",0");
            entry.SetValue("InstallLocation", Destination);
            entry.SetValue("UninstallString", Quote(Path.Combine(Destination, Uninstaller)) + " --uninstall");
            entry.SetValue("NoModify", 1, RegistryValueKind.DWord);
            entry.SetValue("NoRepair", 1, RegistryValueKind.DWord);
        }
        dynamic shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        dynamic link = shell.CreateShortcut(Shortcut);
        link.TargetPath = application;
        link.WorkingDirectory = Destination;
        link.Description = "Circuit Lab offline workbench";
        link.Save();
    }

    private static void StartUninstall()
    {
        if (!IsOurInstallation(Destination) || !String.Equals(Installer, Path.Combine(Destination, Uninstaller), StringComparison.OrdinalIgnoreCase))
            throw new IOException("Windows could not verify the Circuit Lab installation.");
        if (MessageBox.Show("Remove Circuit Lab from this Windows account? Saved projects will remain in your profile.", Product,
            MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return;

        string runner = Path.Combine(Path.GetTempPath(), "CircuitLab-Uninstall-" + Guid.NewGuid().ToString("N") + ".exe");
        File.Copy(Installer, runner);
        Process.Start(new ProcessStartInfo(runner, "--remove " + Process.GetCurrentProcess().Id) { UseShellExecute = false });
    }

    private static void FinishUninstall(int originalProcess)
    {
        try { using (Process process = Process.GetProcessById(originalProcess)) process.WaitForExit(8000); }
        catch (ArgumentException) { }
        if (!IsOurInstallation(Destination)) throw new IOException("Windows could not verify the Circuit Lab installation.");
        RemoveFolder(Programs, Destination);
        File.Delete(Shortcut);
        Registry.CurrentUser.DeleteSubKeyTree(UninstallKey, false);
        MessageBox.Show("Circuit Lab has been removed.", Product, MessageBoxButtons.OK, MessageBoxIcon.Information);
    }

    private sealed class SetupWindow : Form
    {
        private readonly Label detail;
        private readonly Button next;
        private readonly ProgressBar progress;
        private bool installing;
        private bool complete;

        public SetupWindow()
        {
            var ink = Color.FromArgb(13, 38, 57);
            var amber = Color.FromArgb(255, 169, 91);
            Text = "Circuit Lab Setup";
            Icon = System.Drawing.Icon.ExtractAssociatedIcon(Installer);
            ClientSize = new Size(468, 265);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            BackColor = ink;
            ForeColor = Color.FromArgb(233, 243, 250);
            Font = new Font("Segoe UI", 10);

            var heading = new Label { Text = Product, Location = new Point(28, 22), AutoSize = true,
                Font = new Font("Segoe UI", 24, FontStyle.Bold) };
            detail = new Label { Text = "Install the blueprint workbench and Arduino tools for this Windows account. Everything needed to get started is included.",
                Location = new Point(29, 78), Size = new Size(408, 67) };
            progress = new ProgressBar { Location = new Point(29, 156), Size = new Size(408, 5), Visible = false,
                Style = ProgressBarStyle.Marquee, MarqueeAnimationSpeed = 28 };
            next = new Button { Text = "Install", Location = new Point(276, 196), Size = new Size(161, 38),
                BackColor = amber, ForeColor = ink, FlatStyle = FlatStyle.Flat };
            next.FlatAppearance.BorderSize = 0;
            next.Click += InstallOrOpen;
            AcceptButton = next;
            Controls.AddRange(new Control[] { heading, detail, progress, next });
            FormClosing += (sender, eventArgs) => { if (installing) eventArgs.Cancel = true; };
        }

        private async void InstallOrOpen(object sender, EventArgs e)
        {
            if (complete)
            {
                Process.Start(new ProcessStartInfo(Path.Combine(Destination, Product + ".exe")) { UseShellExecute = true });
                Close();
                return;
            }
            installing = true;
            next.Enabled = false;
            progress.Visible = true;
            try
            {
                await Task.Run(() => Install(message => BeginInvoke(new Action(() => detail.Text = message))));
                detail.Text = "Circuit Lab is ready. Open it now or find it in the Start menu.";
                next.Text = "Open Circuit Lab";
                complete = true;
            }
            catch (Exception error)
            {
                detail.Text = "Setup stopped before it could finish.";
                MessageBox.Show(this, error.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                installing = false;
                progress.Visible = false;
                next.Enabled = true;
            }
        }
    }
}
