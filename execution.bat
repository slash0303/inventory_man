@echo off

:: wt batch
wt ^
--profile "PowerShell" --title "React" pwsh -NoExit -Command "cd %~dp0inventory-front && npm start" ^
; --profile "PowerShell" --title "Backend" pwsh -NoExit -Command "cd %~dp0inventory-back && .venv_inventory/Scripts/activate && python server.py" ^
; --profile "PowerShell" --title "Console" pwsh -NoExit -Command "cd %~dp0 && pwd && code ."