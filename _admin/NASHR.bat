@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo.
echo  Darslar va e'lon (kurs.js) GitHub ga yuborilmoqda...
echo.
git add kurs.js
git commit -m "Darslar va e'lon yangilandi"
git push
echo.
if errorlevel 1 (echo  Xato bo'ldi - yuqoridagi xabarni o'qing.) else (echo  Tayyor! 1-2 daqiqadan keyin o'quvchilarda yangilanadi.)
pause
