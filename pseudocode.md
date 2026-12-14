little pseudocode, for how this is gonna work:

let commit_reminder_interval = get_from_extension_config(commit_reminder_interval)

let status_bar_thing = create_status_bar_thing()

let last_commit_reminder = 0

loop {
    let latest_commit = get_latest_commit()
    let time_since_last_commit = current_time - latest_commit.time 

    if (time_since_last_commit > commit_reminder_interval) && ((current_time() - latest_commit_reminder) > 2 minutes){
        showDialog(
            text: "You haven't commited in a while! You will be reminded again in two minutes!"
            options: {
                "Ok" -> Close dialog
            }
        )
        continue
    }

    update_status_bar_thing("Last Commit: {}", time_since_last_commit)

    sleep(1 minute)
}

so basically, we make a config where you specify the interval between commit reminders
if you havent commited since that reminder