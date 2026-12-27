@echo off
title Local Web Game Editor
cd /d "%~dp0"
node editor/server.mjs --open
pause
