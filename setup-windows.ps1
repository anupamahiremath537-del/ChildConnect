<#
  setup-windows.ps1
  Small helper script to prepare the project on a Windows machine.
  Usage: Open PowerShell in the project root and run:
    .\setup-windows.ps1
#>

Write-Host "== ChildConnect setup helper ==" -ForegroundColor Cyan

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host "npm is not installed or not in PATH. Install Node.js (which includes npm) before proceeding." -ForegroundColor Red
  exit 1
}

Write-Host "Installing npm dependencies..." -ForegroundColor Green
npm install

# Copy .env.example to .env if .env does not exist
if (-not (Test-Path -Path .env)) {
  if (Test-Path -Path .env.example) {
    Copy-Item .env.example .env
    Write-Host "Created .env from .env.example. Edit .env and fill in your Supabase keys before running the app." -ForegroundColor Yellow
  } else {
    Write-Host ".env.example not found — create a .env file with your REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY." -ForegroundColor Yellow
  }
} else {
  Write-Host ".env already exists — leaving it untouched." -ForegroundColor Green
}

Write-Host "Setup complete. Next steps:" -ForegroundColor Cyan
Write-Host "1) Edit .env and add your Supabase credentials (REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY)."
Write-Host "2) Start the dev server: npm start"
Write-Host "3) To create a production build: npm run build"
Write-Host "4) To push to GitHub follow the README instructions (see README.md)."