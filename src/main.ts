import { getCommitTimestamp } from "./git"
import * as vscode from "vscode";

export async function main() {
    const startTime = Date.now().valueOf();
    let lastReminder = 0;
    setInterval(() => {
        mainInner(startTime, lastReminder)
    } , 1000);
}

// * so, basically, three things are checked 

async function mainInner(start_time: number) {
    const reminderInterval = vscode.workspace.getConfiguration('commitReminder.reminderInterval');
    const lastCommit = await getCommitTimestamp();
    const currentTime = Date.now().valueOf();
    const millisSinceCommit = currentTime - lastCommit; 
    console.log("Time since commit: %d | Interval between commit: %d", millisSinceCommit, reminderInterval)
}