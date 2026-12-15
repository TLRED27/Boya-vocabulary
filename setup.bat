@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  py -3.12 -m venv .venv
  if errorlevel 1 goto fail
)
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto fail
set "PATH=%ProgramFiles%\Tesseract-OCR;%PATH%"
tesseract --list-langs
if errorlevel 1 echo OCR optional: install Tesseract with chi_sim and vie. See WINDOWS.md
echo Ready. Run start.bat
pause
exit /b 0
:fail
echo Setup failed. Check Python 3.12, Internet and WINDOWS.md
pause
exit /b 1
