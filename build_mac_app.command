#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Установи Node.js LTS с https://nodejs.org/ и запусти скрипт снова."
  read -p "Нажми Enter чтобы закрыть..."
  exit 1
fi
if [ ! -d "node_modules" ]; then
  echo "Устанавливаю зависимости Electron и electron-builder..."
  npm install
fi
echo "Собираю macOS приложение (.dmg и .app)..."
npm run build:mac
echo "Готово! Установщик лежит в папке dist/"
open dist
read -p "Нажми Enter чтобы закрыть..."
