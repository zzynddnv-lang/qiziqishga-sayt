@echo off
title Push to GitHub - CS2 Upgrader
cd /d "%~dp0"
echo ========================================================
echo   CS2 UPGRADER - GITHUB GA YUKLASH (PUSH)
echo   Repozitoriya: https://github.com/zzynddnv-lang/qiziqishga-sayt.git
echo ========================================================
echo.
git push -u origin main
echo.
if %errorlevel% neq 0 (
    echo [DIQQAT] Agar xatolik bersa:
    echo 1. Brauzerda ochilgan oynada GitHub hisobingizga ruxsat bering.
    echo 2. Yoki GitHub Personal Access Token (PAT) kiriting.
) else (
    echo [MUVAFFAQIYATLI] Barcha fayllar GitHub ga yuklandi!
)
echo.
echo ========================================================
pause
