# Video banane wala script. Ek chhota local server chalata hai (sirf isi computper par), Chrome mein page kholta hai,
# aur page jo file bhejta hai use OutDir mein save karta hai. Kaam khatam hote hi dono band ho jaate hain.
# Misaal: .\make.ps1 -Page 'scene-01/scene1.html?stills=1,6,12' -OutDir 'D:\claude work\scene-01\stills'
param([string]$Page,[string]$OutDir,[int]$Limit=100,[int]$Port=0,[switch]$NoGpu)
$root=Split-Path (Split-Path $PSCommandPath)
$chrome="$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
if(-not $Port){$Port=Get-Random -Minimum 20000 -Maximum 40000}
New-Item -ItemType Directory -Force $OutDir | Out-Null
$l=New-Object Net.HttpListener; $l.Prefixes.Add("http://localhost:$Port/"); $l.Start()
$prof=Join-Path $env:TEMP "mmj-chrome-$Port"
$a=@('--headless=new','--hide-scrollbars','--no-first-run','--disable-extensions','--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--autoplay-policy=no-user-gesture-required',"--user-data-dir=`"$prof`"",'--window-size=1280,720')
if($NoGpu){$a+='--disable-gpu'}
$sw=[Diagnostics.Stopwatch]::StartNew()
$p=Start-Process -FilePath $chrome -ArgumentList ($a+"`"http://localhost:$Port/$Page`"") -PassThru -WindowStyle Hidden
$types=@{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.png'='image/png';'.json'='application/json'}
$end='timeout'
try{ while($sw.Elapsed.TotalSeconds -lt $Limit){
  $ar=$l.BeginGetContext($null,$null)
  while(-not $ar.AsyncWaitHandle.WaitOne(300)){ if($sw.Elapsed.TotalSeconds -ge $Limit){break} }
  if(-not $ar.IsCompleted){break}
  $c=$l.EndGetContext($ar); $u=[Uri]::UnescapeDataString($c.Request.Url.AbsolutePath); $stop=$false
  try{
   if($c.Request.HttpMethod -eq 'POST'){
     if($u -match '^/save/([\w\-\.]+)$'){ $f=[IO.File]::Create((Join-Path $OutDir $Matches[1])); $c.Request.InputStream.CopyTo($f); $f.Close(); "saved $($Matches[1])" }
     else{ $r=New-Object IO.StreamReader($c.Request.InputStream,[Text.Encoding]::UTF8); $t=$r.ReadToEnd(); "[$([int]$sw.Elapsed.TotalSeconds)s] $t"; if($u -eq '/done'){$end='ok';$stop=$true}; if($u -eq '/fail'){$end='fail';$stop=$true} }
   } else {
     $path=[IO.Path]::GetFullPath((Join-Path $root $u.TrimStart('/')))
     if($path.StartsWith($root+'\') -and (Test-Path -LiteralPath $path -PathType Leaf)){ $b=[IO.File]::ReadAllBytes($path); $ct=$types[[IO.Path]::GetExtension($path)]; if($ct){$c.Response.ContentType=$ct}; $c.Response.OutputStream.Write($b,0,$b.Length) } else {$c.Response.StatusCode=404}
   }
  } finally { $c.Response.Close() }
  if($stop){break}
 } } finally { $l.Stop(); if(-not $p.HasExited){ taskkill /PID $p.Id /T /F 2>$null | Out-Null }; Start-Sleep -Milliseconds 400; Remove-Item -LiteralPath $prof -Recurse -Force -ErrorAction SilentlyContinue }
"result: $end, $([int]$sw.Elapsed.TotalSeconds) s"
