#!/bin/bash
echo "==================================================="
echo "Iniciando Cafe Valle POS (Hub Server & UI)"
echo "==================================================="

echo "[1] Verificando e instalando dependencias del Backend..."
cd backend
npm install
# Iniciar backend en segundo plano
node server.js &
BACKEND_PID=$!
cd ..

echo "[2] Esperando a que el backend inicie..."
sleep 3

echo "[3] Iniciando la Interfaz de Usuario (Frontend / Electron)..."
cd frontend
npm install
# Iniciar frontend en segundo plano
npm run start:electron &
FRONTEND_PID=$!
cd ..

echo ""
echo "==================================================="
echo "Sistema Iniciado Correctamente."
echo "Pulse Ctrl+C para detener todos los servicios."
echo "==================================================="

# Al presionar Ctrl+C (SIGINT), matar los procesos hijos
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM
wait
