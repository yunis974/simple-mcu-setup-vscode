import * as vscode from 'vscode';

export class MCUSetupViewProvider implements vscode.WebviewViewProvider{

    constructor(
        private readonly extensionUri: vscode.Uri
    ) {}

    resolveWebviewView(
        webviewView: vscode.WebviewView
    ){

        const cssUri = webviewView.webview.asWebviewUri(
            vscode.Uri.joinPath(this.extensionUri, 'media', 'main.css')
        );

        const jsUri = webviewView.webview.asWebviewUri(
            vscode.Uri.joinPath(this.extensionUri, 'media', 'main.js')
        );

        webviewView.webview.options = {
            enableScripts: true
        };

        webviewView.webview.html = `
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <link rel="stylesheet" href="${cssUri}">
</head>

<body>

    <header>
        <h1>MCU Setup</h1>
        <p>Create a bare-metal microcontroller project.</p>
    </header>

    <main>

        <section class="form-section">
            <label for="projectName">
                Project name
            </label>

            <input
                id="projectName"
                type="text"
                placeholder="my-mcu-project"
            >
        </section>

        <section class="form-section">
            <label for="mcu">
                Microcontroller
            </label>

            <select id="mcu">
                <option value="">Select a microcontroller...</option>

                <option value="STM32F103CBT6">
                    STM32F103CBT6
                </option>

                <option value="STM32F103C8T6">
                    STM32F103C8T6
                </option>

                <option value="STM32F401CCU6">
                    STM32F401CCU6
                </option>
            </select>
        </section>

        <button id="createProject">
            Create Project
        </button>

    </main>

    <script src="${jsUri}"></script>
</body>
</html>
        `;

        webviewView.webview.onDidReceiveMessage(message => {
            if (message.command === 'test') {
                vscode.window.showInformationMessage('Le bouton fonctionne !');
            }
        });

    }
    
}