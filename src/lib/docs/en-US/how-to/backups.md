# Back Up and Restore

Take a backup of BookCore’s database, keep it somewhere safe, and put BookCore back as it was.

You need to be an administrator. A backup holds everyone’s reading, highlights, notes, accounts and settings. Your book files are never in it, and never touched. BookCore also takes one every day, and one before each update.

![Backups: Back Up Now, with a note, Before tidying series, and the Back Up Now button, marked 1; the line “74.5 GB free where backups are kept. A backup takes about 1.1 MB.”, marked 2; the line saying the newest 3 backups are kept and one is taken every day at 3:00 AM, with Change in Server Settings, marked 3; Backups Kept, with a backup taken by hand by admin, Before tidying series, marked Kept, marked 4; and a backup taken before updating to build 1350, with Download, Restore… and Keep, marked 5.](backups "Backups")

## Take a Backup

1. Open **Admin**, then **Backups**.
2. Under **Back Up Now** **(1)**, type a note if you like, such as what you’re about to change.
3. Choose **Back Up Now**. The page says when it’s done, and the backup is listed under **Backups Kept** **(4)**.
4. To keep it for good, choose **Keep** under it. Otherwise it goes by itself once newer ones are taken.

## Keep a Copy Elsewhere

Backups are kept in the folder `backups` of BookCore’s data folder: on the same disk as BookCore. To keep one somewhere else, choose **Download** **(5)** under it, give your password again, and save the file. It holds everyone’s accounts (passwords only as hashes), so keep it safe.

## Restore a Backup

![The dialog Restore the Backup of a date and time?, marked 1: a warning that everything since is lost, with what has changed since it was taken, that apps can fall out of step, and that everyone is signed out; what a restore does; a box to tick, I understand that this can’t be undone; Your Password; and Cancel and Restore.](backups-restore "Restore a backup")

1. Under **Backups Kept**, choose **Restore…** under the backup.
2. Read what is lost: everything added or changed since the backup was taken.
3. Tick **I understand that this can’t be undone**, give **Your Password**, and choose **Restore**.
4. Everyone is told BookCore restarts in 5 minutes. **Restore Now** starts at once; **Call It Off** cancels.
5. BookCore takes a backup of itself as it is now, then restarts with the backup in place. The restart takes about a minute.

To undo a restore, restore the backup taken just before it: **Restore the Backup Taken Before**, under **Last Restore**.

If nothing is set to start BookCore again when it stops, the page says so: start it again yourself after the restore. With Docker, it starts again by itself.

## Move to a New Server

On the new BookCore, under **Upload a Backup**, **Choose a Backup File** uploads one you downloaded. It is checked, listed as Uploaded, and restored like any other. Everything on the new BookCore is replaced by what’s in the file, accounts included.

## See Also

- [Backups](/docs/admin/backups), with how many are kept and the daily backup.
