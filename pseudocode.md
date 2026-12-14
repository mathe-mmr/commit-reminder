little pseudocode, for how this is gonna work:

commit_reminder_interval = get_from_extension_config(commit_reminder_interval)

loop {
    let latest_commit = get_latest_commit()
    let latest_commit_time = latest_commit.time

    if (current_time() - latest_commit_time) > commit_reminder_interval {
        showDialog(
            text: "You haven't commited in a while! You will be reminded again in two minutes!"
            options: {
                "Ok" -> Close dialog
            }
        )
        sleep(2 minutes)
        continue
    }
    sleep(1 minute)
}

