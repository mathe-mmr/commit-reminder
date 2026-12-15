import * as vscode from 'vscode';
import { GitExtension, API as GitAPI} from './@types/git';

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

export async function getCommitTimestamp(): Promise<number>{
    const git = await getGitApi();
    let repo = git?.repositories[0];

    if (repo) {
        const latestCommit = await repo.getCommit('HEAD');
        const commitDate = latestCommit?.authorDate;

        const commitTimestamp = commitDate?.valueOf();

        return commitTimestamp ?? 0;
      }
    return 0;
}

// uhhh so basically, 
// we create an repo
