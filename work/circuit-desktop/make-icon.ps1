$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$out = Join-Path $PSScriptRoot '.build'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$images = @()
foreach ($size in @(16, 24, 32, 48, 64, 128, 256)) {
    $bitmap = [Drawing.Bitmap]::new($size, $size, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $canvas = [Drawing.Graphics]::FromImage($bitmap)
    $canvas.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $canvas.ScaleTransform([single]($size/48.0), [single]($size/48.0))
    $background = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#051326'))
    $accent = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#ffad66'))
    $ink = [Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#e6dfce'), [single]2.2)
    $shape = [Drawing.Drawing2D.GraphicsPath]::new()
    $shape.AddArc(0, 0, 16, 16, 180, 90)
    $shape.AddArc(32, 0, 16, 16, 270, 90)
    $shape.AddArc(32, 32, 16, 16, 0, 90)
    $shape.AddArc(0, 32, 16, 16, 90, 90)
    $shape.CloseFigure()
    $canvas.FillPath($background, $shape)
    $canvas.DrawLines($ink, [Drawing.Point[]]@([Drawing.Point]::new(9,31),[Drawing.Point]::new(17,14),[Drawing.Point]::new(25,31)))
    $canvas.DrawLine($ink, 12, 26, 22, 26)
    $canvas.DrawArc($ink, 25, 14, 18, 18, 53, 254)
    $canvas.FillEllipse($accent, 38, 31, 4, 4)
    $buffer = [IO.MemoryStream]::new()
    $bitmap.Save($buffer, [Drawing.Imaging.ImageFormat]::Png)
    $images += @{ Size = $size; Payload = $buffer.ToArray() }
    $buffer.Dispose()
    $shape.Dispose()
    $ink.Dispose()
    $accent.Dispose()
    $background.Dispose()
    $canvas.Dispose()
    $bitmap.Dispose()
}

$filename = Join-Path $out 'circuit-lab.ico'
$stream = [IO.File]::Open($filename, [IO.FileMode]::Create)
$writer = [IO.BinaryWriter]::new($stream)
try {
    $writer.Write([uint16]0)
    $writer.Write([uint16]1)
    $writer.Write([uint16]$images.Count)
    $offset = 6 + $images.Count * 16
    foreach ($image in $images) {
        $dimension = [byte]($image.Size % 256)
        $writer.Write($dimension)
        $writer.Write($dimension)
        $writer.Write([byte]0)
        $writer.Write([byte]0)
        $writer.Write([uint16]1)
        $writer.Write([uint16]32)
        $writer.Write([uint32]$image.Payload.Length)
        $writer.Write([uint32]$offset)
        $offset += $image.Payload.Length
    }
    foreach ($image in $images) { $writer.Write([byte[]]$image.Payload) }
} finally {
    $writer.Dispose()
}
