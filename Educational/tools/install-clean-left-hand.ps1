$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$sourcePath='C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-4da21fc8-5e23-42b4-9a17-392ad00410ea.png'
$targetPath=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3\hand_left.png'
$source=[Drawing.Bitmap]::new($sourcePath)
$bitmap=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics=[Drawing.Graphics]::FromImage($bitmap);$graphics.DrawImageUnscaled($source,0,0);$graphics.Dispose();$source.Dispose()
$width=$bitmap.Width;$height=$bitmap.Height;$seen=[Collections.BitArray]::new($width*$height);$queue=[Collections.Generic.Queue[int]]::new()
for($x=0;$x-lt$width;$x++){$queue.Enqueue($x);$queue.Enqueue(($height-1)*$width+$x)}
for($y=1;$y-lt$height-1;$y++){$queue.Enqueue($y*$width);$queue.Enqueue($y*$width+$width-1)}
while($queue.Count){$index=$queue.Dequeue();if($seen[$index]){continue};$seen[$index]=$true;$x=$index%$width;$y=[int][Math]::Floor($index/$width);$c=$bitmap.GetPixel($x,$y)
  $background=$c.A-lt10-or($c.G-lt135-and$c.B-lt125)
  if(-not$background){continue};$bitmap.SetPixel($x,$y,[Drawing.Color]::Transparent)
  if($x-gt0){$queue.Enqueue($index-1)};if($x-lt$width-1){$queue.Enqueue($index+1)};if($y-gt0){$queue.Enqueue($index-$width)};if($y-lt$height-1){$queue.Enqueue($index+$width)}
}
$output=[Drawing.Bitmap]::new(72,113,[Drawing.Imaging.PixelFormat]::Format32bppArgb);$graphics=[Drawing.Graphics]::FromImage($output);$graphics.Clear([Drawing.Color]::Transparent);$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceCopy;$graphics.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic;$graphics.DrawImage($bitmap,[Drawing.Rectangle]::new(0,0,72,113),0,0,$width,$height,[Drawing.GraphicsUnit]::Pixel);$graphics.Dispose();$bitmap.Dispose();$output.Save($targetPath,[Drawing.Imaging.ImageFormat]::Png);$output.Dispose()
Write-Output 'Installed compact left hand.'
