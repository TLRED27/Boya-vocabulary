@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
 echo Run setup.bat first.
 pause
 exit /b 1
)
set "PATH=%ProgramFiles%\Tesseract-OCR;%PATH%"
echo Open http://127.0.0.1:8080 in your browser after startup.
echo Enter your private Studio password if prompted. Never enter an OpenAI key here.
".venv\Scripts\python.exe" server.py
if errorlevel 1 pause
