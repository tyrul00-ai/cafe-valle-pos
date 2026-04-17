@echo off
echo ===================================================
echo Iniciando Cafe Valle POS (Hub Server ^& UI)
echo ===================================================

echo [1] Verificando e instalando dependencias del Backend...
cd backend
call npm install
start "Cafe Valle - Backend Server" cmd /c "node server.js"
cd ..

echo [2] Esperando a que el backend inicie...
timeout /t 3 /nobreak >nul

echo [3] Iniciando la Interfaz de Usuario (Frontend / Electron)...
cd frontend
call npm install
start "Cafe Valle - Frontend (Electron)" cmd /c "npm run start:electron"
cd ..

echo.
echo ===================================================
echo Sistema Iniciado Correctamente.
echo El panel POS abrira en una nueva ventana.
echo Para apagar el sistema, cierre esta terminal.
echo ===================================================
pause
