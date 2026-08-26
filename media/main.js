const vscode = acquireVsCodeApi();

document.getElementById('testButton').addEventListener('click', () => {
    vscode.postMessage({
        command: 'test'
    });
});