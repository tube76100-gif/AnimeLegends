#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Установи Node.js LTS с https://nodejs.org/ и запусти скрипт снова."
  read -p "Нажми Enter чтобы закрыть..."
  exit 1
fi
if [ ! -d "node_modules" ]; then
  echo "Устанавливаю Electron (только один раз)..."
  npm install
fi
echo "Запускаю Anime Legends: Multiverse..."
npm start
