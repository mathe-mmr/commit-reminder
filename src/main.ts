import { time } from "console";
import { getCommitTimestamp } from "./git"
import {millisToString} from "./utils"
import * as vscode from "vscode";
    
let statusBarItem: vscode.StatusBarItem;

const intervalBetweenReminder = 120 * 1000; // 120 thousand millisecond, or 120 seconds
const timeBeforeFirstRemind = intervalBetweenReminder; // it's a different variable because WHAT IF? HUH? WHAT IF I NEED TO BE A DIFFERENT TIME?
// oh yeah, there's prob an more efficient way to do this, y'know 2 minute warming up thing, but that would mean negative number!

export async function main(context: vscode.ExtensionContext) {
    const startTime = Date.now().valueOf();

    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 80);
    statusBarItem.text = 'Starting...'; // * this is def wrong
    statusBarItem.show();

    let lastReminder = 0;
    let running = false;
    setInterval(async () => {
        if (running) return;
        running = true;
        try {
            lastReminder = await mainInner(startTime, lastReminder, context);
        } catch (err) {
            console.warn(err);
        } finally {
            running = false;
        }
    } , 1000);
}

// * so, basically, three things are checked 

async function mainInner(startTime: number, lastReminder: number, context: vscode.ExtensionContext): Promise<number> {
    const reminderInterval = vscode.workspace.getConfiguration('commitReminder').get<number>('reminderInterval', 600);
    const reminderIntervalMs = reminderInterval * 1000;

    const lastCommit = await getCommitTimestamp();
    const currentTime = Date.now().valueOf();
    const millisSinceCommit = currentTime - lastCommit; 
    
    const millisSinceLastReminder = currentTime - lastReminder;

    const timeSinceStart = currentTime - startTime;

    const stringCommitElapsed = millisToString(millisSinceCommit);

    statusBarItem.text = `Last Commit: ${stringCommitElapsed}`;

    if ((millisSinceCommit > reminderIntervalMs) && (millisSinceLastReminder > intervalBetweenReminder) && (timeSinceStart > intervalBetweenReminder)) {
        console.log("Commit time!");
        vscode.window.showInformationMessage(`You haven't commited in: ${stringCommitElapsed}. Please commit as soon as possible`, {modal: true});
        return Date.now().valueOf();
    }

    return lastReminder;
}