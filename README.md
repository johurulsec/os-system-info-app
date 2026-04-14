# System Info App

An Electron desktop app that reads system information from a native C++ executable and displays it in a simple Windows UI.

## Features

- Shows RAM used in MB
- Shows total RAM in MB
- Shows CPU usage output from the native executable
- Uses Electron IPC to call a C++ binary from the desktop app

## Tech Stack

- Electron
- Node.js
- C++
- Windows API (`GlobalMemoryStatusEx`)

## Project Structure

```text
system-info-app/
|- index.html
|- main.js
|- preload.js
|- renderer.js
|- package.json
|- cpp/
|  |- systeminfo.cpp
|  |- systeminfo.exe
```

## How It Works

1. The Electron app starts from `main.js`.
2. When the user clicks the button in the UI, the renderer calls `window.api.getSystemInfo()`.
3. Electron runs `cpp/systeminfo.exe`.
4. The C++ program prints system data in `KEY:VALUE` format.
5. The renderer parses that output and displays the values.

## Requirements

- Windows
- Node.js and npm
- Electron dependencies installed
- `systeminfo.exe` available in the `cpp` folder

If you want to rebuild the native executable, you also need `g++`.

## Install

```powershell
npm install
```

## Run

```powershell
npm start
```

## Rebuild The C++ Executable

From the project root:

```powershell
g++ .\cpp\systeminfo.cpp -o .\cpp\systeminfo.exe -static-libgcc -static-libstdc++
```

The static flags are important here because they let Electron run the EXE without depending on MinGW DLLs being present in `PATH`.

## Build Installers

This project is configured to build Windows packages with Electron Builder.

Configured targets:

- `nsis`
- `msi`
- `appx`

Run:

```powershell
npm run build
```

## Current Output Format From C++

The native executable prints lines like:

```text
RAM_USED_MB:6909
RAM_TOTAL_MB:8035
CPU_USAGE:45
```

## Important Note

`CPU_USAGE` is currently hardcoded to `45` in `cpp/systeminfo.cpp`. RAM values are real, but CPU usage is not yet calculated dynamically.

## Packaging Note

`package.json` includes `cpp/systeminfo.exe` as an extra resource for packaged builds.

