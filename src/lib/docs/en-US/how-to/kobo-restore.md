# Restore a Kobo’s Settings by Hand

Put a Kobo’s settings back yourself, from a backup of them.

::: draft

BookCore’s Set Up Kobo page can back up your Kobo’s settings and restore them for you. This page shows how to do it yourself, from a backup you downloaded.

:::

The scripts in BookCore’s repository, under [Or Use the Script](#or-use-the-script), make the same backups.

## What a Backup Holds

A backup is a zip of the Kobo’s settings folder, `.kobo/Kobo`, and nothing else: no books, and not your Kobo’s library (`KoboReader.sqlite`). The files in it are stored uncompressed, exactly as they were. The zip also holds `BOOKCORE-BACKUP.txt`, which lists:

- `serial`: the Kobo the backup is of. Restore it only to that Kobo.
- `firmware`: the Kobo’s software when the backup was made.
- `folder` and `made`: the folder backed up, and when (UTC).
- One `file` line per file: its SHA-256, its size in bytes, and its path inside the folder.

## Before You Start

1. Connect the Kobo to your computer with a USB cable, and tap Connect on the Kobo.
2. Find your Kobo’s serial. On the Kobo it is in Settings › Device Information. On its drive, it is the first part of the file `.kobo/version`, before the first comma. It must be the same as the `serial` line in `BOOKCORE-BACKUP.txt`. If it isn’t, stop: the backup is of another Kobo.
3. Copy the folder `.kobo/Kobo` from the Kobo to your computer. That is your way back if anything goes wrong. On a Mac, press Command-Shift-. in Finder to show the hidden `.kobo` folder. On Windows, turn on View › Show › Hidden Items in File Explorer.

## Check the Backup

Unzip the backup into a new folder. For each `file` line in `BOOKCORE-BACKUP.txt`, check that the file is there and that its SHA-256 matches:

- Mac or Linux: `shasum -a 256 "Kobo eReader.conf"` (or `sha256sum`)
- Windows (PowerShell): `Get-FileHash "Kobo eReader.conf" -Algorithm SHA256` (it shows the hash in capitals; that’s fine)

Don’t restore the backup if any file is missing, doesn’t match, or isn’t listed, or if a path starts with `/` or contains `..`.

## Restore

1. Copy each listed file into `.kobo/Kobo` on the Kobo, keeping its folders, and replace the file that’s there. Don’t copy `BOOKCORE-BACKUP.txt`.
2. Leave any other files in `.kobo/Kobo` as they are.
3. Eject the Kobo (Finder: Eject; Windows: Safely Remove Hardware), then unplug it. The Kobo restarts with the restored settings.

## Or Use the Script

The scripts in BookCore’s repository, `scripts/device-setup`, do the same checks and refuse any backup that fails one. Before restoring, they back up the folder as it is.

- Mac or Linux: `sh bookcore-kobo.sh restore /Volumes/KOBOeReader backup.zip`
- Windows: `powershell -ExecutionPolicy Bypass -File bookcore-kobo.ps1 restore E:\ backup.zip`

The same scripts can also `setup`, `undo` and `backup`.

