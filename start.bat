@echo off
cd /d "%~dp0"
echo Starting Meal Notes at http://127.0.0.1:4173
echo Keep this window open while you use the app. Press Ctrl+C to stop.
py -m http.server 4173 --bind 127.0.0.1
if errorlevel 1 (
  echo Python launcher "py" was not found or the server could not start.
  echo Install Python 3, then double-click start.bat again.
  pause
)

