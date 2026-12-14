import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "commit-reminder" is now active!');

	const gitExtension = vscode.extensions.getExtension<GitExtension>('vscode.git').exports;
	const api = gitExtension.getAPI(1);	

}

// This method is called when your extension is deactivated
export function deactivate() {}
