[Reflection.Assembly]::LoadWithPartialName("System.Drawing") | Out-Null
$images = @("img/fv2.jpg", "img/fv3.jpg", "img/fv1.jpg")
foreach ($img in $images) {
    $fullPath = Resolve-Path (Join-Path $PSScriptRoot "..\$img")
    $image = [System.Drawing.Image]::FromFile($fullPath)
    Write-Host "$img : $($image.Width)x$($image.Height)"
    $image.Dispose()
}
