$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$sourcePath = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-b41453f5-0231-410b-9288-9a7888d7e13d.png'
$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'assets\explorer-master-v1'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$original = [Drawing.Bitmap]::new($sourcePath)
$master = [Drawing.Bitmap]::new($original.Width, $original.Height, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [Drawing.Graphics]::FromImage($master)
$g.DrawImageUnscaled($original, 0, 0)
$g.Dispose(); $original.Dispose()

# Remove only the border-connected near-white field; enclosed whites such as
# the shirt, eyes, socks and shoes remain untouched.
$w=$master.Width; $h=$master.Height
$seen=[Collections.BitArray]::new($w*$h)
$queue=[Collections.Generic.Queue[int]]::new()
for($x=0;$x-lt$w;$x++){$queue.Enqueue($x);$queue.Enqueue(($h-1)*$w+$x)}
for($y=1;$y-lt$h-1;$y++){$queue.Enqueue($y*$w);$queue.Enqueue($y*$w+$w-1)}
while($queue.Count){
  $i=$queue.Dequeue(); if($seen[$i]){continue}; $seen[$i]=$true
  $x=$i%$w; $y=[int][Math]::Floor($i/$w); $c=$master.GetPixel($x,$y)
  if(-not($c.R-ge238-and$c.G-ge238-and$c.B-ge238)){continue}
  $master.SetPixel($x,$y,[Drawing.Color]::Transparent)
  if($x-gt0){$queue.Enqueue($i-1)};if($x-lt$w-1){$queue.Enqueue($i+1)}
  if($y-gt0){$queue.Enqueue($i-$w)};if($y-lt$h-1){$queue.Enqueue($i+$w)}
}
$master.Save((Join-Path $outDir 'master.png'),[Drawing.Imaging.ImageFormat]::Png)

$parts = [ordered]@{
  head               = @(340,25,345,380)
  torso              = @(300,350,425,420)
  upper_arm_left     = @(245,500,155,190)
  lower_arm_left     = @(205,675,150,250)
  upper_arm_right    = @(625,500,155,190)
  lower_arm_right    = @(675,675,145,250)
  upper_leg_left     = @(340,730,180,330)
  lower_leg_left     = @(325,1040,190,315)
  foot_left          = @(275,1335,210,160)
  upper_leg_right    = @(500,730,180,330)
  lower_leg_right    = @(510,1040,190,315)
  foot_right         = @(540,1335,210,160)
}
foreach($entry in $parts.GetEnumerator()){
  $v=$entry.Value; $rect=[Drawing.Rectangle]::new($v[0],$v[1],$v[2],$v[3])
  $piece=$master.Clone($rect,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $piece.Save((Join-Path $outDir ($entry.Key+'.png')),[Drawing.Imaging.ImageFormat]::Png)
  $piece.Dispose()
}
$master.Dispose()

# The blink was edited from the same master at the same canvas coordinates, so
# it can use the identical head crop without any runtime registration offset.
$blinkPath='C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-2835f420-8d42-4650-9c0a-202e65ee545c.png'
$src=[Drawing.Bitmap]::new($blinkPath);$blink=[Drawing.Bitmap]::new($src.Width,$src.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($blink);$g.DrawImageUnscaled($src,0,0);$g.Dispose();$src.Dispose()
$w=$blink.Width;$h=$blink.Height;$seen=[Collections.BitArray]::new($w*$h);$queue=[Collections.Generic.Queue[int]]::new()
for($x=0;$x-lt$w;$x++){$queue.Enqueue($x);$queue.Enqueue(($h-1)*$w+$x)};for($y=1;$y-lt$h-1;$y++){$queue.Enqueue($y*$w);$queue.Enqueue($y*$w+$w-1)}
while($queue.Count){$i=$queue.Dequeue();if($seen[$i]){continue};$seen[$i]=$true;$x=$i%$w;$y=[int][Math]::Floor($i/$w);$c=$blink.GetPixel($x,$y);if(-not($c.R-ge238-and$c.G-ge238-and$c.B-ge238)){continue};$blink.SetPixel($x,$y,[Drawing.Color]::Transparent);if($x-gt0){$queue.Enqueue($i-1)};if($x-lt$w-1){$queue.Enqueue($i+1)};if($y-gt0){$queue.Enqueue($i-$w)};if($y-lt$h-1){$queue.Enqueue($i+$w)}}
$headRect=[Drawing.Rectangle]::new(340,25,345,380);$blinkHead=$blink.Clone($headRect,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$blinkHead.Save((Join-Path $outDir 'head_blink.png'),[Drawing.Imaging.ImageFormat]::Png);$blinkHead.Dispose();$blink.Dispose()

$manifest = [ordered]@{
  canvas=@{width=1024;height=1536}
  pivots=@{
    head=@(512,370); shoulder_left=@(360,520); elbow_left=@(300,680)
    shoulder_right=@(664,520); elbow_right=@(725,680)
    hip_left=@(450,760); knee_left=@(430,1050); ankle_left=@(405,1345)
    hip_right=@(570,760); knee_right=@(590,1050); ankle_right=@(620,1345)
  }
  parts=$parts
}
$manifest | ConvertTo-Json -Depth 6 | Set-Content -Encoding UTF8 (Join-Path $outDir 'manifest.json')
Write-Output "Built unified master rig assets in $outDir"
