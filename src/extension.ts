import * as vscode from 'vscode';
import {main} from './main'

export function activate(context: vscode.ExtensionContext) {
    main(context);
}

// This method is called when your extension is deactivated
export function deactivate() {}
