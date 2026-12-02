# ============================================================
# Design Quest — local static server (zero dependencies)
# Serves ./app on http://localhost:4173  (GLM port assignment)
# Why not npm/vite: no Node.js runtime exists on this machine.
# Run:  powershell -ExecutionPolicy Bypass -File serve.ps1
# ============================================================
$port = 4173
$root = Join-Path $PSScriptRoot "app"
$mime = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"; ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"; ".jpg" = "image/jpeg"; ".svg" = "image/svg+xml"
  ".gif"  = "image/gif"; ".ico" = "image/x-icon"; ".woff2" = "font/woff2"
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Design Quest serving http://localhost:$port/  (Ctrl+C to stop)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($path -eq "/") { $path = "/index.html" }
    $file = Join-Path $root ($path -replace "/", "\")
    if (-not (Test-Path $file -PathType Leaf)) { $file = Join-Path $root "index.html" } # SPA fallback
    $ext = [IO.Path]::GetExtension($file).ToLowerInvariant()
    $bytes = [IO.File]::ReadAllBytes($file)
    $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
    $ctx.Response.Headers["Cache-Control"] = "no-cache"   # dev server: always fresh
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $ctx.Response.OutputStream.Close()
  }
} finally {
  $listener.Stop()
}
