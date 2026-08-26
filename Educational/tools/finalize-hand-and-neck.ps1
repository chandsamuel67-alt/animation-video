$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$folder=Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\explorer-rig-v3'

# Replace the lower portion of the left forearm with one continuous palm silhouette.
$handPath=Join-Path $folder 'forearm_hand_left.png';$source=[Drawing.Bitmap]::new($handPath)
$hand=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics=[Drawing.Graphics]::FromImage($hand);$graphics.DrawImageUnscaled($source,0,0);$source.Dispose()
$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceCopy
$graphics.FillRectangle([Drawing.Brushes]::Transparent,0,137,$hand.Width,$hand.Height-137)
$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceOver;$graphics.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::HighQuality
$path=[Drawing.Drawing2D.GraphicsPath]::new();$path.AddBezier(21,132,12,150,7,176,10,203);$path.AddBezier(10,203,13,226,24,247,37,253);$path.AddBezier(37,253,48,250,55,226,56,205);$path.AddBezier(56,205,69,201,72,187,65,178);$path.AddBezier(65,178,60,170,56,163,52,142);$path.AddBezier(52,142,42,134,31,131,21,132);$path.CloseFigure()
$brush=[Drawing.Drawing2D.LinearGradientBrush]::new([Drawing.Point]::new(10,140),[Drawing.Point]::new(62,240),[Drawing.Color]::FromArgb(255,244,151,105),[Drawing.Color]::FromArgb(255,202,91,61));$graphics.FillPath($brush,$path);$brush.Dispose()
$pen=[Drawing.Pen]::new([Drawing.Color]::FromArgb(95,145,65,48),1.2);$graphics.DrawBezier($pen,25,198,25,220,29,237,33,247);$graphics.DrawBezier($pen,35,194,36,218,39,235,41,247);$graphics.DrawBezier($pen,45,190,47,210,48,226,47,239);$pen.Dispose();$path.Dispose();$graphics.Dispose();$hand.Save($handPath,[Drawing.Imaging.ImageFormat]::Png);$hand.Dispose()

# Replace the right palm with the same continuous mirrored silhouette.
$rightPath=Join-Path $folder 'forearm_hand_right.png';$source=[Drawing.Bitmap]::new($rightPath)
$right=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb);$graphics=[Drawing.Graphics]::FromImage($right);$graphics.DrawImageUnscaled($source,0,0);$source.Dispose();$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceCopy;$graphics.FillRectangle([Drawing.Brushes]::Transparent,0,137,$right.Width,$right.Height-137);$graphics.CompositingMode=[Drawing.Drawing2D.CompositingMode]::SourceOver;$graphics.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::HighQuality
$path=[Drawing.Drawing2D.GraphicsPath]::new();$path.AddBezier(58,132,67,150,72,176,69,203);$path.AddBezier(69,203,66,226,55,247,42,252);$path.AddBezier(42,252,31,249,24,226,23,205);$path.AddBezier(23,205,10,201,7,187,14,178);$path.AddBezier(14,178,19,170,23,163,27,142);$path.AddBezier(27,142,37,134,48,131,58,132);$path.CloseFigure();$brush=[Drawing.Drawing2D.LinearGradientBrush]::new([Drawing.Point]::new(69,140),[Drawing.Point]::new(17,240),[Drawing.Color]::FromArgb(255,244,151,105),[Drawing.Color]::FromArgb(255,202,91,61));$graphics.FillPath($brush,$path);$brush.Dispose();$pen=[Drawing.Pen]::new([Drawing.Color]::FromArgb(95,145,65,48),1.2);$graphics.DrawBezier($pen,54,198,54,220,50,237,46,247);$graphics.DrawBezier($pen,44,194,43,218,40,235,38,247);$graphics.DrawBezier($pen,34,190,32,210,31,226,32,239);$pen.Dispose();$path.Dispose();$graphics.Dispose();$right.Save($rightPath,[Drawing.Imaging.ImageFormat]::Png);$right.Dispose()

# Remove only the duplicate torso skin neck; preserve the shirt collar.
$torsoPath=Join-Path $folder 'torso.png';$source=[Drawing.Bitmap]::new($torsoPath)
$torso=[Drawing.Bitmap]::new($source.Width,$source.Height,[Drawing.Imaging.PixelFormat]::Format32bppArgb);$graphics=[Drawing.Graphics]::FromImage($torso);$graphics.DrawImageUnscaled($source,0,0);$graphics.Dispose();$source.Dispose()
for($y=0;$y-lt62;$y++){for($x=120;$x-lt236;$x++){$c=$torso.GetPixel($x,$y);$skin=$c.A-gt0-and$c.R-gt150-and$c.G-gt70-and$c.G-lt205-and$c.B-lt175-and($c.R-$c.G)-gt25;if($skin){$torso.SetPixel($x,$y,[Drawing.Color]::Transparent)}}}
$torso.Save($torsoPath,[Drawing.Imaging.ImageFormat]::Png);$torso.Dispose()

# A single centered connector bridges the head neck to the preserved shirt collar.
$neck=[Drawing.Bitmap]::new(90,76,[Drawing.Imaging.PixelFormat]::Format32bppArgb);$graphics=[Drawing.Graphics]::FromImage($neck);$graphics.Clear([Drawing.Color]::Transparent);$graphics.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::HighQuality
$neckPath=[Drawing.Drawing2D.GraphicsPath]::new();$neckPath.AddBezier(17,0,15,22,14,54,22,71);$neckPath.AddBezier(22,71,38,78,53,78,68,71);$neckPath.AddBezier(68,71,76,53,75,22,73,0);$neckPath.CloseFigure();$neckBrush=[Drawing.Drawing2D.LinearGradientBrush]::new([Drawing.Point]::new(12,0),[Drawing.Point]::new(78,70),[Drawing.Color]::FromArgb(255,237,142,98),[Drawing.Color]::FromArgb(255,220,120,82));$graphics.FillPath($neckBrush,$neckPath);$neckBrush.Dispose();$neckPath.Dispose();$graphics.Dispose();$neck.Save((Join-Path $folder 'neck_connector.png'),[Drawing.Imaging.ImageFormat]::Png);$neck.Dispose()
Write-Output 'Finalized continuous left hand and single neck connector.'
