import * as vscode from 'vscode';
import { GitExtension, API as GitAPI } from '../@types/git';

async function getGitApi(): Promise<GitAPI | undefined> {
  const gitExtension = vscode.extensions.getExtension<GitExtension>('vscode.git');
  if (!gitExtension) {
    return undefined;
  }

  // Activate the extension if it hasn't been activated yet
  const extension = gitExtension.isActive
    ? gitExtension.exports
    : await gitExtension.activate();

  return extension.getAPI(1);
}

// This method is called when your extension is deactivated
export function deactivate() {}
