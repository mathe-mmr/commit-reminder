import { getCommitTimestamp } from "./git"
import * as vscode from "vscode";

export async function main() {
    const start_time = Date.now().valueOf();
    setInterval(() => {
        mainInner(start_time)
    } , 1000);
}

async function mainInner(start_time: number) {
    const reminderInterval = vscode.workspace.getConfiguration('reminderInterval');
    const lastCommit = await getCommitTimestamp();
    const currentTime = Date.now().valueOf();
    const millisSinceCommit = currentTime - lastCommit; 
    console.log("Time since commit: %d | Interval between commit: %d", millisSinceCommit, reminderInterval)
}