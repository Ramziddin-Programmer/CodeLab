@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo.
echo  CodeLab ustoz paneli ochilmoqda...
echo  Panel bilan ishlayotganingizda bu oynani YOPMANG.
echo.
start "" cmd /c "timeout /t 2 >nul & start http://127.0.0.1:8090/_admin/"
python -m http.server 8090 --bind 127.0.0.1
if errorlevel 1 (
  echo.
  echo  Python topilmadi yoki 8090 port band. Python o'rnatilganini tekshiring.
  pause
)
