# Sync a Kobo

Send titles to a Kobo e-reader, and keep your place in sync between the Kobo, the browser and your phone.

Each person links their own Kobo, once. You need the Kobo’s USB cable and a computer, to put one line in the Kobo’s settings file. Titles locked by their seller (DRM) can’t be sent.

## Turn On Kobo Sync (an Administrator, Once)

1. Open **Admin**, then **Plugins**.
2. Under **On and Off**, turn on **Kobo Sync**.
3. On its page, under **Plugins** in the Admin menu, **Address Kobos Use** is BookCore’s address for Kobos away from home, such as `https://books.example.org`. Left empty, BookCore uses the best of its own addresses.

The plugin’s page has these settings too:

- **Send EPUBs as KEPUB**: a Kobo keeps your exact place in a KEPUB, but only the start of a chapter in a plain EPUB.
- **Send Comics as Picture Books** and **Send PDFs as Picture Books**: a Kobo can’t take these files by sync, so each page goes as a picture made for its screen.
- **Pass Other Requests to Kobo**: Kobo’s store, purchases and borrowed titles keep working beside BookCore’s titles.
- **New Kobos Sync**: what a newly linked Kobo syncs, until its owner chooses otherwise.

## Link Your Kobo

![Kobo E-Readers, under Reading Apps on the Account page: the four steps; Links, with Kobo Libra and Kobo Clara, each with when it was made and last used, and Revoke; the App Name field, marked 1; Make Link, marked 2; and the link to Your Kobos, marked 3.](howto-kobo "Kobo E-Readers")

1. Open **Account**, from your name at the top of any page.
2. Under **Reading Apps**, **Kobo E-Readers**, type a name for the Kobo **(1)**, such as Kobo Clara.
3. Choose **Make Link** **(2)**. A line is shown, starting `api_endpoint=`. Copy it: it’s shown only once. When BookCore has more than one address, choose under **Where You Use It** whether the Kobo is used **At Home** or **Anywhere**.
4. Connect the Kobo to your computer with its cable.
5. On the Kobo, open the file `.kobo/Kobo/Kobo eReader.conf`. Find the line that starts with `api_endpoint=`, and put the copied line in its place. Save the file.
6. Eject the Kobo, then tap **Sync** on it.

## Choose What It Syncs

![Your Kobos: Kobo Libra and Kobo Clara, each syncing What You Choose, with Titles on It, Last Sync, Sync Whole Library and Sync Everything Again.](howto-kobos "Your Kobos")

**Your Kobos** **(3)** lists your linked Kobos, what each syncs, how many titles are on it and when it last synced.

- **Sync Whole Library** sends every title you may see.
- Otherwise it syncs **What You Choose**: on a title’s page, under **Start Reading**, choose **Sync with** and the Kobo’s name, such as **Sync with Kobo Libra**. With more than one Kobo, choose which under **Kobo** beside it.
- **Sync Everything Again** sends everything afresh at the next sync.
- **Show BookCore in the Store** makes the Kobo’s store show your BookCore titles from its next sync; **Show Kobo’s Store** puts Kobo’s own store back.

**Sync with Kobo** works on a collection or a library too, from its page: its titles arrive at the next sync.

## What Goes Both Ways

At each sync:

- Your place: where you stopped on the Kobo is where BookCore opens, and the other way round.
- Your highlights, notes and dog-ears, made on the Kobo or in BookCore.

When you finish a title, the Kobo asks for a rating and a review. BookCore keeps them as your **My Rating** and **My Review**, and they’re never sent to Kobo.

## Stop a Kobo

Under **Links** on the Account page, **Revoke** stops that Kobo from syncing.

## Put a Kobo’s Settings Back

To back up a Kobo’s settings, or put them back from a backup yourself, see [Restore a Kobo’s Settings by Hand](/docs/how-to/kobo-restore).
