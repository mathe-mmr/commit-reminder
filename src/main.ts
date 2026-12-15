import { getCommitTimestamp } from "./git"
import * as vscode from "vscode";

export async function main() {
    const startTime = Date.now().valueOf();
    let lastReminder = 0;
    let running = false;
    setInterval(async () => {
        if (running) return;
        running = true;
        try {
            lastReminder = await mainInner(startTime, lastReminder);
        } catch (err) {
            console.warn(err);
        } finally {
            running = false;
        }
    } , 1000);
}

// * so, basically, three things are checked 

async function mainInner(start_time: number, lastReminder: number): Promise<number> {
    const reminderInterval = vscode.workspace.getConfiguration('commitReminder').get<number>('reminderInterval', 600);
    const reminderIntervalMs = reminderInterval * 1000;

    const lastCommit = await getCommitTimestamp();
    const currentTime = Date.now().valueOf();
    const millisSinceCommit = currentTime - lastCommit; 
    
    console.log("Time since commit: %d | Interval between commit: %d", millisSinceCommit, reminderIntervalMs);

    if (millisSinceCommit > reminderIntervalMs) {
        console.log("Commit time!0");
    }

    return 0;
}