@echo off
setlocal EnableDelayedExpansion
cls

echo ============================================================
echo   React + TypeScript + shadcn Boilerplate — Setup Wizard
echo ============================================================
echo.

:: ── Collect user input ────────────────────────────────────────

set /p APP_NAME="Enter your app name (e.g. my-dashboard): "
set /p FIGMA_API_KEY="Enter your Figma API key: "
set /p FIGMA_DESIGN_SYSTEM_URL="Enter your Figma design system URL: "
set /p FIGMA_OUTPUT_FILE_URL="Enter your Figma output file URL: "
set /p NGROK_AUTH_TOKEN="Enter your ngrok auth token: "

echo.
echo ── Writing .env file ─────────────────────────────────────────
(
  echo APP_NAME=%APP_NAME%
  echo FIGMA_API_KEY=%FIGMA_API_KEY%
  echo FIGMA_DESIGN_SYSTEM_URL=%FIGMA_DESIGN_SYSTEM_URL%
  echo FIGMA_OUTPUT_FILE_URL=%FIGMA_OUTPUT_FILE_URL%
  echo NGROK_AUTH_TOKEN=%NGROK_AUTH_TOKEN%
) > .env
echo Done.

:: ── Replace placeholders in guideline files ────────────────────

echo ── Replacing placeholders in guideline files ─────────────────

for %%F in (
  "CLAUDE.md"
  "guidelines\ARCHITECTURE.md"
  "guidelines\DESIGN_SYSTEM.md"
  "guidelines\SESSION_START.md"
  "guidelines\WORKFLOW.md"
) do (
  if exist %%F (
    powershell -Command "(Get-Content %%F) -replace '\{\{APP_NAME\}\}', '%APP_NAME%' -replace '\{\{FIGMA_DESIGN_SYSTEM_URL\}\}', '%FIGMA_DESIGN_SYSTEM_URL%' -replace '\{\{FIGMA_OUTPUT_FILE_URL\}\}', '%FIGMA_OUTPUT_FILE_URL%' | Set-Content %%F"
    echo   Updated: %%F
  )
)
echo Done.

:: ── Update package.json app name ──────────────────────────────

echo ── Updating package.json name ────────────────────────────────
powershell -Command "(Get-Content package.json) -replace '\"name\": \"my-app\"', '\"name\": \"%APP_NAME%\"' | Set-Content package.json"
echo Done.

:: ── Write start.bat with correct app path ─────────────────────

echo ── Writing start.bat ─────────────────────────────────────────
(
  echo @echo off
  echo echo Starting %APP_NAME% development environment...
  echo.
  echo start "%APP_NAME% - NPM" cmd /k "cd /d %CD% ^&^& npm start"
  echo timeout /t 5 /nobreak
  echo start "ngrok" cmd /k "ngrok http 3000"
  echo.
  echo echo Done^^!
  echo echo App: http://localhost:3000
  echo pause
) > start.bat
echo Done.

:: ── Create .mcp.json with Figma token ────────────────────────

echo ── Creating .mcp.json ────────────────────────────────────────
(
  echo {
  echo   "mcpServers": {
  echo     "figma": {
  echo       "command": "npx",
  echo       "args": ["-y", "figma-developer-mcp", "--figma-api-key=%FIGMA_API_KEY%", "--stdio"]
  echo     }
  echo   }
  echo }
) > .mcp.json
echo Done.

:: ── Authenticate ngrok ────────────────────────────────────────

echo ── Configuring ngrok ─────────────────────────────────────────
ngrok config add-authtoken %NGROK_AUTH_TOKEN% 2>nul
if errorlevel 1 (
  echo   [WARNING] ngrok not found in PATH — configure manually:
  echo   ngrok config add-authtoken %NGROK_AUTH_TOKEN%
) else (
  echo   Done.
)

:: ── Install npm dependencies ──────────────────────────────────

echo ── Installing npm dependencies ───────────────────────────────
call npm install
echo Done.

:: ── Open VS Code ──────────────────────────────────────────────

echo ── Opening VS Code ───────────────────────────────────────────
code . 2>nul
if errorlevel 1 echo   [INFO] VS Code not found — open the folder manually.

:: ── Done ─────────────────────────────────────────────────────

echo.
echo ============================================================
echo   Setup complete! Run start.bat to launch the app.
echo ============================================================
echo.
pause
endlocal
