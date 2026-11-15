@echo off
setlocal
cd /d "%~dp0"
set "WACKEY_NODE_DIR=%LOCALAPPDATA%\WackeyTech\node\node-v24.22.3-win-x64"
if not exist "%WACKEY_NODE_DIR%\node.exe" (
  echo WackeyTech needs its Node 24 runtime. See README.md for setup.
  pause
  exit /b 1
)
set "PATH=%WACKEY_NODE_DIR%;%PATH%"
echo Starting WackeyTech with Node 24 at http://127.0.0.1:3000
call "%WACKEY_NODE_DIR%\npm.cmd" run dev -- --hostname 127.0.0.1
if errorlevel 1 pause
