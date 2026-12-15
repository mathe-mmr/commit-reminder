import { getCommitTimestamp } from "./git"

export async function main() {
    let start_time = Date.now().valueOf();
    setInterval(() => {
        mainInner(start_time)
    } , 1000);
}

async function mainInner(start_time: number) {
    let last_commit = await getCommitTimestamp();
    console.log("Last commit: {}", last_commit);
}