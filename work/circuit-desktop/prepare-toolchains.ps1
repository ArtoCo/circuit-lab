$ErrorActionPreference = 'Stop'

$build = Join-Path $PSScriptRoot '.build'
$arduino = Join-Path $build 'arduino'
$bin = Join-Path $arduino 'bin'
$data = Join-Path $arduino 'data'
$downloads = Join-Path $build 'arduino-downloads'
$sketchbook = Join-Path $build 'build-sketchbook'
$config = Join-Path $build 'download-arduino-cli.yaml'
$cli = Join-Path $bin 'arduino-cli.exe'
$version = '1.3.1'
$archiveName = "arduino-cli_${version}_Windows_64bit.zip"
$archive = Join-Path $downloads $archiveName
$archiveSha = 'cfece6f356fdc9ca003cc3f0a488470030719c8e0e7bfce5e42ac9410d87441f'

New-Item -ItemType Directory -Path $bin, $data, $downloads, $sketchbook -Force | Out-Null

function Invoke-Native {
    param([string] $Program, [string[]] $Arguments)
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program exited with code $LASTEXITCODE." }
}

if (!(Test-Path -LiteralPath $archive)) {
    Invoke-Native curl.exe @('-fLsS', '--retry', '2', "https://downloads.arduino.cc/arduino-cli/$archiveName", '-o', $archive)
}
if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $archiveSha) {
    throw 'The Arduino CLI archive does not match its published checksum.'
}
Expand-Archive -LiteralPath $archive -DestinationPath $bin -Force

$settings = @{
    board_manager = @{ additional_urls = @(
        'https://drazzy.com/package_drazzy.com_index.json',
        'https://github.com/earlephilhower/arduino-pico/releases/download/global/package_rp2040_index.json',
        'https://espressif.github.io/arduino-esp32/package_esp32_index.json'
    ) }
    cloud_api = @{ skip_board_detection_calls = $true }
    directories = @{ data = $data; downloads = $downloads; user = $sketchbook }
    metrics = @{ enabled = $false }
    updater = @{ enable_notification = $false }
} | ConvertTo-Json -Depth 5
[IO.File]::WriteAllText($config, $settings, [Text.UTF8Encoding]::new($false))

if (!(Test-Path -LiteralPath (Join-Path $data 'package_rp2040_index.json'))) {
    Invoke-Native $cli @('--config-file', $config, 'core', 'update-index')
}

foreach ($core in @('arduino:avr@1.8.6', 'ATTinyCore:avr@1.5.2', 'rp2040:rp2040@4.3.1', 'esp32:esp32@2.0.17')) {
    Write-Output "Preparing $core"
    Invoke-Native $cli @('--config-file', $config, 'core', 'install', '--skip-post-install', '--skip-pre-uninstall', $core)
}

Invoke-Native $cli @('--config-file', $config, 'core', 'list')
