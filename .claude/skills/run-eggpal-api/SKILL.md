---
name: run-eggpal-api
description: >-
  Starts the EggPalAPI backend in Debug mode on http://localhost:5036 and checks
  that it responds. Also stops or restarts it. Use when the user asks to run,
  start, debug, restart or stop the EggPal API or backend, or when the app shows
  network errors because the API is not running.
disable-model-invocation: true
---

# Run EggPalAPI

The API is a separate repository next to EggPal. The project is in `../EggPalAPI/EggPalAPI`, relative to the EggPal folder. It uses the real `eggpal` database on this computer.

## Start

1. Check whether port 5036 is in use (PowerShell):

   `Get-NetTCPConnection -LocalPort 5036 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Get-CimInstance Win32_Process -Filter "ProcessId=$($_.OwningProcess)" } | Select-Object ProcessId, Name, CommandLine`

   If EggPalAPI is already running, do not start a second copy. Go to **Check**. If another program has the port, name it and stop.

2. Tell the user which API branch will run: `git -C ../EggPalAPI branch --show-current`. Do not switch branches.

3. From `../EggPalAPI/EggPalAPI`, run this as a background task:

   `dotnet run --configuration Debug --launch-profile http`

## Check

Wait up to 60 seconds for a 200 response from `http://localhost:5036/api/get-sales-history`. The first start takes longer because it builds the project.

Use only GET requests to check the API. POST requests save records in the real database.

Then tell the user that it is running, its address and its branch.

## If it fails

Read the background task's output and report the actual error.

- **Build error:** show the error and the file. Do not change code unless the user asks.
- **File is locked or being used by another process:** another copy is probably running, often from Visual Studio. Ask the user to stop it there.
- **Cannot connect to SQL Server:** check `Get-Service 'MSSQL$SQLEXPRESS'`. If it is stopped, ask the user to start it.
- **Invalid object name 'eggloss':** the user needs to run `SQL Scripts/CreateEggLossTable.sql` in SSMS. Do not run it for them unless they ask.

## Stop or restart

Stop the background task if this session started it. Otherwise, find the process on port 5036, confirm that it is EggPalAPI, and ask before stopping it. To restart, stop it and then start it again. Code changes need a restart.

## Breakpoints

This runs the Debug build but does not pause on breakpoints. For that, the user can open `EggPalAPI.slnx` in Visual Studio and press F5, or use **Debug > Attach to Process** and choose `EggPalAPI.exe` while it is running.
