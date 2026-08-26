$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$asset = Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3\head_blink.png'
$generated = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-df770211-1e8b-441d-a73e-b7bc53148518.png'
$source = [Drawing.Bitmap]::new($generated)
$canvas = [Drawing.Bitmap]::new(811, 1056, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics = [Drawing.Graphics]::FromImage($canvas)
$graphics.Clear([Drawing.Color]::Transparent)
$graphics.CompositingMode = [Drawing.Drawing2D.CompositingMode]::SourceCopy
$graphics.CompositingQuality = [Drawing.Drawing2D.CompositingQuality]::HighQuality
$graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# The neutral artwork occupies about 954px of its 1056px canvas; the rest is
# transparent space below the neck. Match that occupied height so the eyes,
# chin and neck remain registered when the sprite changes during a blink.
$drawHeight = 954
$drawWidth = [int][Math]::Round($source.Width * ($drawHeight / $source.Height))
$drawX = [int][Math]::Round((811 - $drawWidth) / 2)
$graphics.DrawImage($source, [Drawing.Rectangle]::new($drawX, 0, $drawWidth, $drawHeight))
$graphics.Dispose()
$source.Dispose()
$canvas.Save($asset, [Drawing.Imaging.ImageFormat]::Png)
$canvas.Dispose()
Write-Output "Aligned blink head to the neutral head canvas."
