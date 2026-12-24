# Questions

Short answers to what people ask most about BookCore.

## Your Files

### Where Are My Files Kept?

Where they are now. BookCore reads the folders you give it and leaves your files there. What BookCore knows about them, everyone’s reading places, highlights and notes, accounts, settings and covers, is in its own data folder: with Docker Compose, the `data` folder beside `compose.yaml`, or `docker/data` when built from its code. That is the folder to back up.

### Does BookCore Change My Files?

No. It never moves, renames or changes them. In Docker, your folders are given to it read-only, so it can’t. Edits to a title’s details are kept in BookCore’s database, not in the file.

The only place BookCore writes files is its own: an Upload Folder, for titles uploaded, shared from a phone or brought over from another program.

### Which Kinds of Files Can It Read?

EPUB and KEPUB, PDF, MOBI, PRC, AZW and AZW3, and FB2, FBZ and .fb2.zip books; comics as CBZ, CBR and CB7; and, with the Markdown plugin, Markdown (.md) documents. Kindle books in KFX or Topaz, and titles locked by their seller (DRM), are listed, but can’t be opened. Kinds of file are plugins, so more can be added.

### What Happens When a File Disappears?

The title goes missing, and is kept out of sight with everyone’s reading places and highlights, until the file is back, such as when a disk is plugged in again. Nothing is lost unless an administrator deletes it for good. See [Remove a Title](/docs/how-to/remove-title#missing-titles).

### Can I Organize My Titles into Series Without Renaming Files?

Yes. BookCore reads series and numbers from the files, their folders and their names, and you correct or confirm them in BookCore. Nothing on disk is renamed. See [Put Titles in a Series](/docs/how-to/arrange-series).

## Reading

### Can I Read in the Browser?

Yes: EPUBs page by page, with a page that turns like paper, plain pages or scrolling; PDFs and comics page by page or scrolling, and comics panel by panel. BookCore opens a title where you left off, in any browser or app.

### Is There an App for Phones?

The BookCore app for iPhone and iPad is coming soon, and Android follows: see [Apps](/apps). You sign in to it with a code from the website. Until then, the website works on phones, and reading apps can use the OPDS feed: see [Connect a Reading App](/docs/how-to/opds).

### Does It Work with a Kobo?

Yes. Kobo Sync sends the titles you choose to a Kobo e-reader, and keeps your place in sync both ways. See [Sync a Kobo](/docs/how-to/kobo).

### Can Several People Use One BookCore?

Yes. Each person has their own account, with their own reading places, highlights, notes, collections and settings, and a role: Reader, Librarian or Administrator. See [Add a User](/docs/how-to/add-user).

::: draft

You choose who sees each library, so a Kids library can be for the children alone, and people can share collections with each other, with groups, or with everyone. See [Choose Who Sees a Library](/docs/how-to/library-access).

:::

### Can I Read Away from Home?

Yes, safely, with Tailscale or a reverse proxy that serves HTTPS. Never use plain HTTP beyond your home network. See [Read Away from Home](/docs/how-to/away-from-home).

## Looking After It

### How Do I Back It Up?

BookCore backs up its database every day, and before each update, and you can take a backup any time under **Admin › Backups**. Download one now and then to keep it elsewhere. Your book files aren’t in backups: back up those as you do now. See [Back Up and Restore](/docs/how-to/backups).

### I Forgot My Password. What Now?

Ask an administrator to set a new one under **Admin › Users**. There’s no reset by email, which is why it’s worth having two administrators. See [Reset a Password](/docs/how-to/reset-password).

### How Do I Know Something Is Wrong?

**Admin › Doctor** checks the whole setup every day, and says what’s wrong, why it matters and how to fix it. See [Act on Doctor’s Findings](/docs/how-to/doctor).

### Does It Need Docker?

Docker is the way we recommend. BookCore also runs directly on a computer with Python and Node installed; `CONTRIBUTING.md` in its code says how.

## Privacy

### What Does BookCore Send to Anyone Else?

Nothing about you, unless you ask. BookCore runs on your own computer, and we don’t receive your titles, what you read, or anything you write. When an administrator looks up a title’s details, BookCore sends that source what is in the search boxes: the title, author and ISBN. Scanning sends nothing. Plugins that get information from other websites say so, and can be turned off.

### Who Can See What I Read?

::: draft

Your reading places, highlights, notes and collections are yours, unless you share a collection. You can also keep any title, series or library private, so that nothing of yours about it is shared. See [Keep Titles Private](/docs/how-to/keep-private).

:::

Whoever runs the server can see what is kept on it. See [Privacy](/privacy).
