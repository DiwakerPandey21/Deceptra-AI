$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$mlDir = Join-Path $root 'ml-backend'
$pythonExe = Join-Path $mlDir '.venv\Scripts\python.exe'

if (-not (Test-Path $pythonExe)) {
  Write-Error "Python 3.11 ML environment not found at $pythonExe"
  exit 1
}

Write-Host "Starting Deceptra AI ML Backend on http://127.0.0.1:8000 ..."
$mlProc = Start-Process -FilePath $pythonExe `
  -ArgumentList @('-m', 'uvicorn', 'backend.main:app', '--host', '127.0.0.1', '--port', '8000') `
  -WorkingDirectory $mlDir `
  -PassThru -NoNewWindow

try {
  $ready = $false
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 500
    try {
      $resp = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/health' -TimeoutSec 2
      if ($resp.status -eq 'ok') {
        $ready = $true
        break
      }
    } catch {
      # wait for uvicorn startup
    }
  }

  if (-not $ready) {
    Write-Warning 'ML Backend did not respond to /health within 15s; starting Vite anyway.'
  } else {
    Write-Host 'ML Backend READY -> http://127.0.0.1:8000 (Model tester: http://127.0.0.1:8000/model-frontend)'
  }

  Write-Host 'Starting Deceptra AI React Frontend on http://localhost:5173 ...'
  Set-Location $root
  npm run dev
} finally {
  if ($mlProc -and -not $mlProc.HasExited) {
    Write-Host "Stopping ML Backend (PID $($mlProc.Id))..."
    Stop-Process -Id $mlProc.Id -Force -ErrorAction SilentlyContinue
  }
}
