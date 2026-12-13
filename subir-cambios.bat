@echo off
rem Guarda los cambios del sitio en Git y los sube a GitHub.
cd /d "%~dp0"
git status --short
echo.
set /p MSG=Describi el cambio (Enter = "Actualizacion de contenido"):
if "%MSG%"=="" set MSG=Actualizacion de contenido
git add -A
git commit -m "%MSG%"
git push
echo.
pause
