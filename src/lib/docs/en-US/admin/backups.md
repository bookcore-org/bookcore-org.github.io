# Backups

Copies of BookCore’s database: everyone’s reading, highlights, notes, accounts and settings. Your book files are never in them, and never touched.

Backups are kept in the folder `backups` of BookCore’s data folder. Each one is checked as it is taken, and a damaged copy is not kept.

![Backups: Back Up Now, with a note, Before tidying series, and the Back Up Now button, marked 1; the line “74.5 GB free where backups are kept. A backup takes about 1.1 MB.”, marked 2; the line saying the newest 3 backups are kept and one is taken every day at 3:00 AM, with Change in Server Settings, marked 3; Backups Kept, with a backup taken by hand by admin, Before tidying series, marked Kept, marked 4; and a backup taken before updating to build 1350, with Download, Restore… and Keep, marked 5.](backups "Backups")

## Back Up Now

**(1)** Type a note if you like, such as what you’re about to change, then press **Back Up Now**. The backup is taken in the background, and the page says when it’s done. Its note shows in the list.

**(2)** Under it: how much disk space is free where backups are kept, and about how much a backup takes. When there isn’t enough space for another backup, Back Up Now can’t be pressed, and a warning says so. Free some space, or delete an older backup.

If nothing is set to start BookCore again when it stops, a line says so. A restore stops BookCore, so after one you start it again yourself.

## Daily Backups and How Many Are Kept

**(3)** This line says how many backups are kept and when the daily backup is taken. **Change in Server Settings** opens the [backups settings](/docs/admin/settings#backups).

- **Daily Backup**: a backup is taken every day, at the hour set. Default setting is On.
- **Hour of the Daily Backup**: on the server’s clock. Default setting is 3 AM.
- **Backups Kept**: the newest this many of each kind are kept: those taken by hand, the daily ones, and those taken before an update. Older ones are deleted by themselves as new ones are taken. From 1 to 100. Default setting is 3.

Backups marked **Keep** are kept for good, however many there are.

## Backups Kept

**(4)** The list, newest first. Each backup shows:

- When it was taken, and how long ago. **Kept** beside it means it is kept for good.
- Why it was taken: Taken by hand (with by whom), Daily, Before updating to a build, Before restoring, or Uploaded. Then its note, if it has one.
- Its size, which BookCore made it, and whether it was checked: Checked: sound, or how many faults were found.
- What it holds: titles, accounts, highlights and notes, and reading places, and when reading progress was last saved in it.

**(5)** The buttons under each backup:

- **Download**: saves the backup file, after you give your password again. The file holds everything in BookCore’s database, including everyone’s accounts (passwords are stored only as hashes), so keep it somewhere safe.
- **Restore…**: puts BookCore back to how it was when the backup was taken. See [Restoring a Backup](#restoring-a-backup).
- **Keep**: keeps the backup for good, so it is never deleted by itself. Press it again to stop keeping it.
- **Delete**: deletes the backup’s file. It shows only for backups kept for good, and for older ones past the number kept. The newest backup is always kept and can’t be deleted.

A backup made by a newer BookCore says so, and can’t be restored until BookCore is updated.

## Backups Taken Before an Update

When BookCore is updated with `run.sh update`, a backup is taken first. It is listed as **Before updating to build** and the build number it updated to, so you can go back if the update goes wrong.

While an update runs, no restore can be started: the update leaves a marker, `UPDATING`, in the folder `restore` of the data folder, and Restore says “An update is running. Try again when it’s done.” The marker is removed when the update ends. A marker left by an update that stopped halfway is believed for two hours, then ignored.

## Restoring a Backup

**Restore…** first asks you to confirm.

![The dialog Restore the Backup of a date and time?, marked 1: a warning that everything since is lost, with what has changed since it was taken, that apps can fall out of step, and that everyone is signed out; what a restore does; a box to tick, I understand that this can’t be undone; Your Password; and Cancel and Restore.](backups-restore "Restore a backup")

The dialog says what has been added or changed since the backup was taken, all of which is lost: titles added, people whose reading moved on, highlights and notes, and new accounts. Shares and reading places made since are gone too, and everyone is signed out of the website; the apps connect again by themselves. Tick the box and give your password to go on.

Then:

1. Everyone is told that BookCore restarts in 5 minutes. A section, **A Restore Is Coming**, says which backup is restored, when, and who asked. **Restore Now** starts at once; **Call It Off** cancels it.
2. A backup of BookCore as it is now is taken first, listed as Before restoring and kept for good, so you can undo the restore.
3. The backup is got ready, work stops, and BookCore restarts and brings the restored database up to date. The steps show under **Restoring**. The restart takes about a minute.

Afterward, **Last Restore** says which backup was restored. **Restore the Backup Taken Before** undoes it. If a restore fails, BookCore is left as it was, and Last Restore says why.

## Upload a Backup

To move BookCore to a new server, or to recover after a disk was lost: **Choose a Backup File** uploads a backup you downloaded. The file is checked fully first, then listed as Uploaded, to be restored like any other.

Restoring an uploaded backup replaces everything in this BookCore: every account, library, collection, highlight and reading place. The accounts become those in the file, so your own password may change, and you might no longer be an administrator. Its libraries name folders that may not be on this server; their titles show as missing until the folders are there.
