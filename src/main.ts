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

async function mainInner(startTime: number, lastReminder: number): Promise<number> {
    const reminderInterval = vscode.workspace.getConfiguration('commitReminder').get<number>('reminderInterval', 600);
    const reminderIntervalMs = reminderInterval * 1000;

    const lastCommit = await getCommitTimestamp();
    const currentTime = Date.now().valueOf();
    const millisSinceCommit = currentTime - lastCommit; 
    
    const millisSinceLastReminder = currentTime - lastReminder;
    const intervalBetweenReminder = 120 * 1000;

    console.log("Time since commit: %d | Interval between commit: %d | Time since last reminder: %d | Time since start: %d", millisSinceCommit, reminderIntervalMs, millisSinceLastReminder, startTime);

    if ((millisSinceCommit > reminderIntervalMs) && (millisSinceLastReminder > intervalBetweenReminder)) {
        console.log("Commit time!");
        return Date.now().valueOf();
    }

    return 0;
}