Anime Legends: Multiverse — сборка приложения для macOS (.app / .dmg)

ЧТО ВНУТРИ:
- www/index.html            — актуальная полноэкранная версия игры (15.4cqw, 100vw x 100vh)
- main.js                   — окно macOS-приложения на Electron (офлайн, сохранения localStorage)
- package.json              — конфигурация сборки под Apple Silicon (arm64) и Intel (x64)
- build/icon.png            — иконка приложения (1024x1024)
- install_and_run.command   — быстрый запуск игры как отдельного окна
- build_mac_app.command     — сборка настоящего установщика .dmg и .app в папку dist/

КАК СОБРАТЬ И УСТАНОВИТЬ НА MAC:
1. Если на Mac ещё не установлен Node.js, скачай версию LTS с https://nodejs.org/
2. Распакуй папку AnimeLegendsMac.
3. Открой Терминал и выполни (один раз, чтобы macOS разрешила запуск .command):
   chmod +x install_and_run.command build_mac_app.command
   (либо кликни правой кнопкой по build_mac_app.command → Открыть)
4. Запусти build_mac_app.command — через минуту откроется папка dist/ с файлом
   Anime Legends Multiverse-1.0.0.dmg (поддерживаются M1–M4 и Intel).
5. Открой .dmg и перетащи Anime Legends Multiverse в папку «Программы» (Applications).
6. При первом запуске неподписанного приложения: правый клик по иконке → «Открыть».
