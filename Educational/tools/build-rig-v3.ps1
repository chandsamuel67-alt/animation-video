$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$project = Split-Path -Parent $PSScriptRoot
$sourceParts = Join-Path $project 'assets\explorer-rig-v2'
$output = Join-Path $project 'assets\explorer-rig-v3'
New-Item -ItemType Directory -Force -Path $output | Out-Null

$headSources = [ordered]@{
  head_speech_a = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-d77854b9-b2b6-4135-b023-0ee886802aa7.png'
  head_surprised = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-a92157d0-d0fa-43c3-a3a6-bb7303b15c59.png'
  head_curious = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-417ffd67-6702-45ad-a1da-5798fcc541a1.png'
  head_happy = 'C:\Users\chand\.codex\generated_images\01a03721-be86-7603-80f0-81577a0012ea\exec-07760f99-01d7-466f-ac49-fb266451d0b9.png'
}

function Remove-BorderChecker([System.Drawing.Bitmap]$bitmap) {
  $w = $bitmap.Width; $h = $bitmap.Height
  $seen = [Collections.BitArray]::new($w * $h)
  $queue = [Collections.Generic.Queue[int]]::new()
  function IsBackground([Drawing.Color]$c) {
    $spread = [Math]::Max($c.R, [Math]::Max($c.G, $c.B)) - [Math]::Min($c.R, [Math]::Min($c.G, $c.B))
    return $c.A -eq 0 -or ($c.R -gt 185 -and $c.G -gt 185 -and $c.B -gt 185 -and $spread -lt 18)
  }
  for ($x=0; $x -lt $w; $x++) { $queue.Enqueue($x); $queue.Enqueue(($h-1)*$w+$x) }
  for ($y=1; $y -lt $h-1; $y++) { $queue.Enqueue($y*$w); $queue.Enqueue($y*$w+$w-1) }
  while ($queue.Count) {
    $i=$queue.Dequeue(); if ($seen[$i]) { continue }; $seen[$i]=$true
    $x=$i%$w; $y=[int][Math]::Floor($i/$w); $c=$bitmap.GetPixel($x,$y)
    if (-not (IsBackground $c)) { continue }
    $bitmap.SetPixel($x,$y,[Drawing.Color]::Transparent)
    if($x -gt 0){$queue.Enqueue($i-1)}; if($x -lt $w-1){$queue.Enqueue($i+1)}
    if($y -gt 0){$queue.Enqueue($i-$w)}; if($y -lt $h-1){$queue.Enqueue($i+$w)}
  }
}

function Save-Trimmed([Drawing.Bitmap]$bitmap, [string]$path) {
  $minX=$bitmap.Width; $minY=$bitmap.Height; $maxX=-1; $maxY=-1
  for($y=0;$y -lt $bitmap.Height;$y+=1){ for($x=0;$x -lt $bitmap.Width;$x+=1){
    if($bitmap.GetPixel($x,$y).A -gt 8){ if($x-lt$minX){$minX=$x};if($y-lt$minY){$minY=$y};if($x-gt$maxX){$maxX=$x};if($y-gt$maxY){$maxY=$y} }
  }}
  if($maxX-lt 0){throw "Empty image: $path"}
  $rect=[Drawing.Rectangle]::new($minX,$minY,$maxX-$minX+1,$maxY-$minY+1)
  $crop=$bitmap.Clone($rect,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $crop.Save($path,[Drawing.Imaging.ImageFormat]::Png); $crop.Dispose()
  return [ordered]@{x=$minX;y=$minY;w=$rect.Width;h=$rect.Height}
}

$manifest=[ordered]@{parts=[ordered]@{};heads=[ordered]@{}}
$bodyNames='torso','upper_arm_left','lower_arm_left','hand_left','upper_arm_right','lower_arm_right','hand_right','upper_leg_left','lower_leg_left','foot_left','upper_leg_right','lower_leg_right','foot_right'
foreach($name in $bodyNames){
  if (Test-Path (Join-Path $output "$name.png")) { continue }
  $bitmap=[Drawing.Bitmap]::new((Join-Path $sourceParts "$name.png"))
  $manifest.parts[$name]=Save-Trimmed $bitmap (Join-Path $output "$name.png")
  $bitmap.Dispose()
}

foreach($entry in $headSources.GetEnumerator()){
  $source=[Drawing.Bitmap]::new($entry.Value)
  $bitmap=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics=[Drawing.Graphics]::FromImage($bitmap); $graphics.DrawImageUnscaled($source,0,0); $graphics.Dispose(); $source.Dispose()
  Remove-BorderChecker $bitmap
  $manifest.heads[$entry.Key]=Save-Trimmed $bitmap (Join-Path $output "$($entry.Key).png")
  $bitmap.Dispose()
}

$manifest | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $output 'manifest.json') -Encoding utf8
Write-Output ($manifest | ConvertTo-Json -Depth 5)
