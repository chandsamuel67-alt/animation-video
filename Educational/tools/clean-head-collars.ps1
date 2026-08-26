$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$assetFolder = Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3'
Get-ChildItem $assetFolder -Filter 'head_*.png' | ForEach-Object {
  $source = [Drawing.Bitmap]::new($_.FullName)
  $bitmap = [Drawing.Bitmap]::new($source.Width, $source.Height, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [Drawing.Graphics]::FromImage($bitmap)
  $graphics.DrawImageUnscaled($source, 0, 0)
  $graphics.Dispose(); $source.Dispose()

  # The torso supplies the final neck and collar. Fade only the generated head's
  # bottom strip, using geometry so facial highlights can never be removed.
  $fadeStart = [int]($bitmap.Height * 0.83)
  $clearStart = [int]($bitmap.Height * 0.86)
  for ($y = $fadeStart; $y -lt $bitmap.Height; $y++) {
    $factor = if ($y -ge $clearStart) { 0.0 } else { 1.0 - (($y - $fadeStart) / ($clearStart - $fadeStart)) }
    for ($x = 0; $x -lt $bitmap.Width; $x++) {
      $color = $bitmap.GetPixel($x, $y)
      if ($color.A -gt 0) {
        $alpha = [int]($color.A * $factor)
        $bitmap.SetPixel($x, $y, [Drawing.Color]::FromArgb($alpha, $color.R, $color.G, $color.B))
      }
    }
  }
  $bitmap.Save($_.FullName, [Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
  Write-Output "Blended $($_.Name)"
}
