# Server Settings

Settings for the whole server: its name, where it writes, sign-in, offline reading, the history of changes and Doctor’s daily check.

Changes take effect when you choose **Save** at the foot of the page. **Find a Setting** at the top finds any setting of Admin by its name; see [Admin Home](/docs/admin#find-a-setting).

![Server Settings, with Find a Setting at the top: the Server Name field, set to BookCore Demo, marked 1; the Files section, with Where BookCore Writes, Allow Writing Inside Library Folders, Largest File That Can Be Added and Type REMOVE to Confirm a Removal, marked 2; and the Sign-In section, marked 3.](settings "Server Settings")

## Server

- **Server Name** **(1)**: the name phones and tablets show when they find BookCore on your network. Left empty, the name of the computer BookCore runs on is used. Up to 63 characters.

## Files

**(2)**

- **Where BookCore Writes**: the folder BookCore writes in, its writable area, set by `BOOKCORE_WRITABLE_AREA` in the server’s settings. Upload folders are made there; your library folders are only read. If BookCore can’t write there, this says so: check the setting and restart BookCore.
- **Allow Writing Inside Library Folders**: lets a library’s upload folder be a new or empty folder inside the library’s own folders. Turning it on asks you to confirm **Allow Writing**, as only BookCore’s own checks then keep your files safe: it writes only inside an upload folder you choose, and never changes or deletes your other files. The server must also let BookCore write there: with `docker/run.sh`, put `BOOKCORE_LIBRARIES_WRITABLE=on` in its settings file; with Docker Compose, add a line under `volumes` that mounts that folder without `:ro`, such as `- ${BOOKS_DIR}/Imported:/books/Imported`, then `docker compose up -d`. Default setting is Off.
- **Largest File That Can Be Added (MB)**: the largest file that can be uploaded to a library BookCore keeps. Default setting is 2048 MB (2 GB), enough for large magazines.
- **Type REMOVE to Confirm a Removal**: BookCore asks before removing a library, folder, collection or user. Normally you tick a box to confirm; with this on, you type REMOVE instead. Default setting is Off.

## Sign-In

**(3)**

- **Can This Server Be Reached From the Internet?**: **Yes**, **No, only from my home network**, or **Not sure**. Your answer sets the sign-in renewal BookCore recommends below: 5 minutes for a server on the internet, or when you aren’t sure; 60 minutes for one only at home.
- **Sign-In Renewal (Minutes)**: how often browsers renew a sign-in, from 1 to 1,440 minutes (one day). Someone signed out, or deleted, can keep using BookCore for up to this long, so shorter is safer on the internet. Default setting is 15 minutes. When yours differs from the recommendation, **Use … Minutes** sets the recommended value.

## Reading

- **Allow Offline Reading**: titles people open are saved on their device, for reading without a connection. When off, no new titles are saved; those saved stay until they’re removed on each device. Everyone’s devices follow the change at once. Default setting is On.

## Changes

- **Days to Keep the History of Changes**: how long edits to titles’ details can be looked at and undone under [Changes](/docs/admin/changes). From 1 to 3,650 days. Default setting is 30 days.

## Usage History

- **Keep a History of How Much of the Computer BookCore Uses**: a small record each minute of memory, processor use, requests and disk space, shown under History on [Server Status](/docs/admin/status). Nothing in it says who did what. Default setting is On.

## Backups

Copies of the database, as [Backups](/docs/admin/backups) shows them.

- **Backups Kept**: the newest this many of each kind are kept, plus those marked Keep. From 1 to 100. Default setting is 3.
- **Daily Backup**: take a backup every day, at the hour below. Default setting is On.
- **Hour of the Daily Backup**: on the server’s clock. Default setting is 3 AM.

## Doctor

[Doctor](/docs/admin/doctor) checks the whole setup every day, and tells you when a disk is running low on space.

- **Check Every Day At**: the hour of the day Doctor checks, on the server’s clock. Default setting is 4 AM.
- **Keep an eye on a disk with less free than**: a percent of the disk, or a number of gigabytes. A disk with less free space than either is marked Keep an Eye On. Default setting is 10% or 5 GB.
- **A disk needs attention with less free than**: the same, for Needs Attention. Default setting is 2% or 1 GB. The Needs Attention limit must be lower than the Keep an Eye On limit.
