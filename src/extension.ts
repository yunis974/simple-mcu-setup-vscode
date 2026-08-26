// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { MCUSetupViewProvider } from './mcuSetupView';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	const createProject = vscode.commands.registerCommand(
		'mcu-setup.createProject',
		async () => {
			const projectName = await vscode.window.showInputBox({
				prompt: 'Project name',
				placeHolder: 'my-stm32-project'
			});


			if (!projectName){
				return;
			}

			vscode.window.showInformationMessage(
				`Creating MCU project: ${projectName}`
			);
			
		}
	);

	context.subscriptions.push(createProject);

	const provider = new MCUSetupViewProvider(context.extensionUri);

	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			'mcuSetupView',
			provider
		)
	);
}

// This method is called when your extension is deactivated
export function deactivate() {}
