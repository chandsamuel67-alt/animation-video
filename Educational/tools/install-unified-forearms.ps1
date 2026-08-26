$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$sourcePath='C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-146d0579-cb7a-426f-baa0-97656b85d29d.png'
$folder=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3'
$source=[Drawing.Bitmap]::new($sourcePath)
$cropRect=[Drawing.Rectangle]::new(230,0,503,1526)

function Save-Unified([string]$name,[int]$width,[int]$height,[bool]$mirror){
  $output=[Drawing.Bitmap]::new($width,$height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics=[Drawing.Graphics]::FromImage($output);$graphics.Clear([Drawing.Color]::Transparent);$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceCopy;$graphics.CompositingQuality=[Drawing.Drawing2D.CompositingQuality]::HighQuality;$graphics.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic;$graphics.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::HighQuality
  if($mirror){$graphics.TranslateTransform($width,0);$graphics.ScaleTransform(-1,1)}
  $graphics.DrawImage($source,[Drawing.Rectangle]::new(0,0,$width,$height),$cropRect,[Drawing.GraphicsUnit]::Pixel)
  $graphics.Dispose();$output.Save((Join-Path $folder $name),[Drawing.Imaging.ImageFormat]::Png);$output.Dispose()
}
Save-Unified 'forearm_hand_left.png' 79 256 $false
Save-Unified 'forearm_hand_right.png' 80 255 $true
$source.Dispose();Write-Output 'Installed unified animation-ready forearm and hand assets.'
