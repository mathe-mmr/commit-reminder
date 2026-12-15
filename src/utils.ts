export function millisToString(timeMillis: number): String {
    let time = timeMillis / 1000; // so we get time in seconds
    if (time < 60) { // 60 seconds = one minute, so if less than one minute
        const output = time + "seconds ago";
        return output;
    } else {
        time = Math.floor(time / 60); // the seconds are divided by 60, giving ya time in minutes, 
        // we floor it to round to the lowest integer, 
        // that way, we get a nice round number
    }
    if (time < 60) { //* 60 min = one hour, so if less than one hour
        const output = time + "minutes ago";
        return output;
    } else {
        time = Math.floor(time / 60); // the minutes are divided by 60, so we get time in hours
    } // * now, if it was less than an day ago
    if (time < 24) {
        const output = time + "hours ago";
        return output
    } else {
        time = Math.floor(time / 24);
    }
    const output = time + "days ago"; // I don't see the need for adding weeks!
    return output;
}