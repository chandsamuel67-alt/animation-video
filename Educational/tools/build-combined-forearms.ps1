$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$folder=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3'

function Build-Forearm([string]$side,[int]$minX,[int]$minY,[int]$width,[int]$height,[int]$armX,[int]$armY,[int]$handX,[int]$handY){
  $arm=[Drawing.Bitmap]::new((Join-Path $folder "lower_arm_$side.png"))
  $handSource=[Drawing.Bitmap]::new((Join-Path $folder "hand_$side.png"))
  $hand=[Drawing.Bitmap]::new($handSource.Width,$handSource.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $handGraphics=[Drawing.Graphics]::FromImage($hand);$handGraphics.DrawImageUnscaled($handSource,0,0);$handGraphics.Dispose();$handSource.Dispose()
  $shift=if($side-eq'left'){@(14,10,6)}else{@(-5,1,5)}
  for($y=0;$y-lt$hand.Height;$y++){for($x=0;$x-lt$hand.Width;$x++){$c=$hand.GetPixel($x,$y);if($c.A-gt0){$r=[Math]::Max(0,[Math]::Min(255,$c.R+$shift[0]));$g=[Math]::Max(0,[Math]::Min(255,$c.G+$shift[1]));$b=[Math]::Max(0,[Math]::Min(255,$c.B+$shift[2]));$hand.SetPixel($x,$y,[Drawing.Color]::FromArgb($c.A,$r,$g,$b))}}}
  for($y=$arm.Height-8;$y-lt$arm.Height;$y++){$factor=($arm.Height-1-$y)/7.0;for($x=0;$x-lt$arm.Width;$x++){$c=$arm.GetPixel($x,$y);if($c.A-gt0){$arm.SetPixel($x,$y,[Drawing.Color]::FromArgb([int]($c.A*$factor),$c.R,$c.G,$c.B))}}}
  $output=[Drawing.Bitmap]::new($width,$height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics=[Drawing.Graphics]::FromImage($output);$graphics.Clear([Drawing.Color]::Transparent)
  $graphics.DrawImageUnscaled($hand,$handX-$minX,$handY-$minY)
  $graphics.DrawImageUnscaled($arm,$armX-$minX,$armY-$minY)
  $graphics.Dispose();$arm.Dispose();$hand.Dispose()
  $output.Save((Join-Path $folder "forearm_hand_$side.png"),[Drawing.Imaging.ImageFormat]::Png);$output.Dispose()
}
Build-Forearm 'left' 295 742 79 256 298 742 295 885
Build-Forearm 'right' 653 742 80 255 653 742 659 885

Write-Output 'Built solid-overlap combined forearms.'
