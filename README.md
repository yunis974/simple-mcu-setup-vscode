# MCU Setup

MCU Setup is a VS Code extension designed to simplify the creation of bare-metal microcontroller projects.

The goal of this project is to provide a simple interface for creating and configuring embedded projects directly from the VS Code sidebar.

## Features

Currently implemented:

- VS Code sidebar interface
- Project name input
- Microcontroller selection
- Communication between the Webview interface and the VS Code extension

Planned features:

- Generate complete bare-metal project structures
- Support multiple microcontroller families
- Generate CMake projects
- Generate startup files
- Generate linker scripts
- Configure Flash and RAM memory regions
- OpenOCD integration
- Build and flash projects directly from VS Code
- Microcontroller database containing hardware information and project configurations

## Project Structure

```text
mcu-setup/
├── src/
│   ├── extension.ts
│   └── mcuSetupView.ts
│
├── media/
│   ├── main.css
│   └── main.js
│
├── resources/
│   └── mcu.svg
│
└── package.json