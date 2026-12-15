import { getCommitTimestamp } from "./git"

export async function main() {
    setInterval(() => {
        mainInner()
    } , 1);
}

async function mainInner() {
    let last_commit = await getCommitTimestamp();
    console.log("INTERVALO")
}