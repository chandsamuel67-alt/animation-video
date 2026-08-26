$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$sourcePath='C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-25bca438-a87e-452c-9504-6eef29228be8.png'
$target=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-master-v1\seated.png'
$source=[Drawing.Bitmap]::new($sourcePath);$bitmap=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($bitmap);$g.DrawImageUnscaled($source,0,0);$g.Dispose();$source.Dispose()
$w=$bitmap.Width;$h=$bitmap.Height;$seen=[Collections.BitArray]::new($w*$h);$queue=[Collections.Generic.Queue[int]]::new()
for($x=0;$x-lt$w;$x++){$queue.Enqueue($x);$queue.Enqueue(($h-1)*$w+$x)};for($y=1;$y-lt$h-1;$y++){$queue.Enqueue($y*$w);$queue.Enqueue($y*$w+$w-1)}
while($queue.Count){$i=$queue.Dequeue();if($seen[$i]){continue};$seen[$i]=$true;$x=$i%$w;$y=[int][Math]::Floor($i/$w);$c=$bitmap.GetPixel($x,$y);if(-not($c.R-ge238-and$c.G-ge238-and$c.B-ge238)){continue};$bitmap.SetPixel($x,$y,[Drawing.Color]::Transparent);if($x-gt0){$queue.Enqueue($i-1)};if($x-lt$w-1){$queue.Enqueue($i+1)};if($y-gt0){$queue.Enqueue($i-$w)};if($y-lt$h-1){$queue.Enqueue($i+$w)}}
$bitmap.Save($target,[Drawing.Imaging.ImageFormat]::Png);$bitmap.Dispose();Write-Output 'Installed master-matched seated pose.'
