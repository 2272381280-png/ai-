@echo off
chcp 65001 >nul
echo ========================================
echo    AI膳食管家 - 本地测试服务器
echo ========================================
echo.
echo 正在启动本地服务器...
echo.
echo 服务器地址：http://localhost:8000/ai-diet.html
echo.
echo 按 Ctrl+C 停止服务器
echo ========================================
echo.

cd /d "%~dp0"
python -m http.server 8000

pause

