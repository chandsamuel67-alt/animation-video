$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$sourcePath='C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-0a49dec7-7b95-4333-8ba5-1ea147f507f3.png'
$folder=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3'
$sourceOriginal=[Drawing.Bitmap]::new($sourcePath)
$source=[Drawing.Bitmap]::new($sourceOriginal.Width,$sourceOriginal.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics=[Drawing.Graphics]::FromImage($source);$graphics.DrawImageUnscaled($sourceOriginal,0,0);$graphics.Dispose();$sourceOriginal.Dispose()
$width=$source.Width;$height=$source.Height;$seen=[Collections.BitArray]::new($width*$height);$queue=[Collections.Generic.Queue[int]]::new()
for($x=0;$x-lt$width;$x++){$queue.Enqueue($x);$queue.Enqueue(($height-1)*$width+$x)}
for($y=1;$y-lt$height-1;$y++){$queue.Enqueue($y*$width);$queue.Enqueue($y*$width+$width-1)}
while($queue.Count){$index=$queue.Dequeue();if($seen[$index]){continue};$seen[$index]=$true;$x=$index%$width;$y=[int][Math]::Floor($index/$width);$c=$source.GetPixel($x,$y);$spread=[Math]::Max($c.R,[Math]::Max($c.G,$c.B))-[Math]::Min($c.R,[Math]::Min($c.G,$c.B));$background=$c.A-lt10-or($c.R-gt185-and$c.G-gt185-and$c.B-gt185-and$spread-lt18);if(-not$background){continue};$source.SetPixel($x,$y,[Drawing.Color]::Transparent);if($x-gt0){$queue.Enqueue($index-1)};if($x-lt$width-1){$queue.Enqueue($index+1)};if($y-gt0){$queue.Enqueue($index-$width)};if($y-lt$height-1){$queue.Enqueue($index+$width)}}

function Save-Hand([string]$name,[int]$targetWidth,[int]$targetHeight,[bool]$mirror){
  $output=[Drawing.Bitmap]::new($targetWidth,$targetHeight,[Drawing.Imaging.PixelFormat]::Format32bppArgb);$graphics=[Drawing.Graphics]::FromImage($output);$graphics.Clear([Drawing.Color]::Transparent);$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceCopy;$graphics.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  if($mirror){$graphics.TranslateTransform($targetWidth,0);$graphics.ScaleTransform(-1,1)}
  # Use only the palm/wrist portion. Mapping the source's full forearm into this
  # slot previously lengthened the character's arms.
  $graphics.DrawImage($source,[Drawing.Rectangle]::new(0,0,$targetWidth,$targetHeight),120,850,520,1100,[Drawing.GraphicsUnit]::Pixel);$graphics.Dispose();$output.Save((Join-Path $folder $name),[Drawing.Imaging.ImageFormat]::Png);$output.Dispose()
}
Save-Hand 'hand_right.png' 74 112 $false
Save-Hand 'hand_left.png' 72 113 $true
$source.Dispose();Write-Output 'Installed clean mirrored left and right hands.'
