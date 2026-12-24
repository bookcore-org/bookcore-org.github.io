# Doctor

BookCore checks its own setup: how it’s reached and signed in to, its disks, libraries, database, backups, plugins and models. It says what’s wrong, why it matters, and how to fix it.

Doctor checks everything once a day, at the hour set under [Server Settings](/docs/admin/settings#doctor), and you can check again at any time. When something needs attention, it shows on [Admin Home](/docs/admin#needs-your-attention) and as a badge beside Doctor in the Admin menu.

![Doctor: “1 thing needs attention, 7 to keep an eye on”, marked 1, with when it last checked and Check Again; the area Network and sign-in, open, with a finding to keep an eye on, “Phones can’t find BookCore by themselves”, with why and what to do, marked 2, and its Not Now button, marked 3; a second finding, “There’s only one administrator”, with Open Users; and 1 Check Passed, folded, marked 4. The area Storage follows.](doctor "Doctor")

## Reading the Results

At the top **(1)**: how many things need attention and how many to keep an eye on, when Doctor last checked, and **Check Again**.

Findings are grouped by area, each a heading that folds, with how many findings in it need you: Network and sign-in, Storage, Libraries and files, Database, Backups, Plugins, Models, Background work, and Versions. An area with something to look at is open when the page opens. Each finding **(2)** has a status, a title, why it matters and how to fix it:

- **Needs attention**: something is wrong, or soon will be.
- **Keep an eye on**: fine for now, but worth watching.
- **Note**: information, not a fault.
- **Good**: the check passed. Each area’s passed checks are folded together at its foot, as “7 Checks Passed” **(4)**.
- **Can’t tell**: the check couldn’t finish, with why.

Many findings have a button to act on them, such as **Scan Now**, **Clear the Cache**, **Remove Them** or **Open Libraries**, and **Details** with the facts behind them, which **Copy** puts on the clipboard. For a finding you know about:

- **Not Now** **(3)** puts it off for a week.
- **It’s Fine** sets it aside for good. Set-aside findings are listed under **Set Aside**, where **Bring Back** returns one.

## What Doctor Checks

**Network and sign-in**

- Whether the page came over HTTPS, or plain HTTP from beyond your home network, where passwords travel in the clear. See [Reaching BookCore from Outside Your Home](/help/reaching-bookcore-from-outside).
- Whether a reverse proxy tells BookCore who asked and how, and lets live updates through.
- Each address in `BOOKCORE_ADDRESSES`: whether it reaches this BookCore. Phones are given only those that do, and never plain HTTP on the internet.
- Whether phones on your home network can find BookCore by themselves.
- Whether there is more than one administrator, and whether the sign-in key is strong.

**Storage**

- Free space on the disk of the data folder and of each library, against the limits set under [Server Settings](/docs/admin/settings#doctor).
- Whether BookCore can write to its data folder, the size of the database and how fast it grows, the size of the cache, and anything left over from unfinished work.

**Libraries and files**

- Whether BookCore can see each library’s folders, and whether a folder holds no titles.
- Files BookCore can’t read, files kept online only, files whose names it can’t use, books locked by their seller (DRM), and titles whose files are gone.
- Whether each library is watched for changes, or needs a scan schedule; when each was last scanned, and whether the scan failed.
- How many titles in each library have details missing, as a note.
- The file of hand-made panels, when `BOOKCORE_PANELS_FILE` names one.

**Database and backups**

- Whether the database is sound and up to date, and whether its change log has grown large.
- Whether a backup has been taken and how old the newest is, whether it’s sound, and whether backups are on a disk of their own.

**Plugins, models, background work and versions**

- Plugins that didn’t load or are off, and sources of details that are on but not set up.
- Model servers that can’t be reached, models that are gone, slow or short of memory, and files that fail their check.
- Background work that has run too long or keeps failing.
- The version of BookCore, and apps seen lately that are too old for it.
