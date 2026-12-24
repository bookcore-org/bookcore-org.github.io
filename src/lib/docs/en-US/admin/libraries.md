# Libraries

Add the folders your titles are in, scan them, and choose how each library notices new files.

A library is a set of folders of one type: books, comics, magazines, tabletop games, or a type a plugin adds. BookCore reads the files in a library’s folders and never moves, renames or changes them. Everyone who can sign in sees every library.

![The Libraries page: the Add Library row at the top, marked 1; a library’s card below it with its name and type, marked 2; its Scan button and ⋮ menu, marked 3; and the card’s parts, Folders, Upload Folder, Scanning and Details, marked 4.](libraries "Libraries")

## Adding a Library

The row at the top **(1)** adds a library:

- **Library name**: what the library is called everywhere in BookCore. Choosing a folder with **Browse…** fills it in with the folder’s name, if it’s empty.
- **Folder**: where the titles are, as the server sees it, such as `/books/novels`. Type it, or choose it with **Browse…**, which lists the server’s folders.
- **Where its files are**:
  - **In a folder of yours**: BookCore reads the folder and everything inside it, and only reads it.
  - **Kept by BookCore**: for titles uploaded, shared from a phone or brought over from another program. BookCore keeps the files itself. The folder is optional and must be empty; left blank, BookCore makes one in its writable area (see [Server Settings](/docs/admin/settings#files)).
- **What the library holds**: its type. The types are listed under [Types](/docs/admin/types).

**Add Library** adds it. Scan it next to read its titles.

## A Library’s Card

Each library has a card **(2)** with its name, its type, how many titles it holds, how many are missing, and when it was last scanned. If the last scan failed, the card says when and why. **Rename** changes its name.

If the library’s plugin is off, the card says so: only administrators see the library, and its titles can’t be opened until the plugin is turned on again under [Plugins](/docs/admin/plugins).

With more than one library, the cards can be sorted. The order is remembered for you, on every device.

## Scanning

**Scan** reads the library’s files to find what is new, changed or gone **(3)**. The arrow beside it has more ways to scan:

![The Scan button’s menu, open, with Quick Scan, Scan, Force Full Rescan and Rebuild Reading Cache, each with a line on what it does, marked 1.](libraries-scan "More ways to scan")

- **Quick Scan**: lists the folders and adds new files, and opens no file it knows. Takes seconds.
- **Scan**: reads every file to see what changed. Minutes in a large library.
- **Force Full Rescan**: reads every file again from scratch, its details and names too. It asks first. Details you edited, and what you confirmed or arranged yourself, stay as they are. Can take a long while.
- **Rebuild Reading Cache**: prepares every title for reading again, if one doesn’t open or looks wrong.

A scan shows its progress on the card, and you can leave the page while it runs. Only one scan of a library runs at a time. Scans run in the background: people reading always come first.

When a scan finds files it couldn’t read, or files that are online only (such as cloud files not yet downloaded), the card lists them under **What Could Not Be Read** and **Files That Are Online Only**.

## The ⋮ Menu

The ⋮ menu beside Scan **(3)** has the rarer actions:

- **Look Up Details**: looks for details for every title in the library, from the sources under [Details Sources](/docs/admin/details-sources). What is found waits under [Details Reviews](/docs/admin/details-reviews); nothing changes until you accept it.
- **Titles With Details Missing**: opens the library, showing its titles that are missing any of their details, such as a cover or a description.
- **Defaults for New Files**: details given to files that arrive from now on. See below.
- **Remove Library…**: removes the library from BookCore, with the records of its titles and what is kept with them: reading places, highlights, and places in collections and series. It says how many titles go and asks first. Files in your folders are never touched. For a library kept by BookCore, you choose whether its files are kept or deleted too.

## Folders

The card’s **Folders** part **(4)** lists the library’s folders, each marked **Read Only**: BookCore only reads them.

- **Add a Folder…** adds another folder to the library. BookCore reads the titles in it and everything inside it, and never changes them. If the new folder holds folders the library already has, you can add it in their place.
- **Change Location…** is for when a folder’s files have moved, to another disk or computer. Type where the folder is now and choose **Compare**: BookCore looks there for each of its titles by contents, and shows what it found and what it didn’t before anything changes. **Move to the New Location** then keeps every title, with everyone’s reading places and highlights.
- **Remove**, when the library has more than one folder, takes the folder out of the library. It asks first. Its titles go from the library, with their reading places, highlights, and places in collections and series; the files stay where they are.

## Upload Folder

Files uploaded, shared from a phone or brought over from another program need a folder BookCore may write to. **Set Up Upload Folder** gives a library one:

- **In BookCore’s Writable Area (Recommended)**: made for you. Your folders stay read only.
- **In a Folder You Choose**: a new or empty folder in BookCore’s writable area, or inside one of the library’s own folders when **Allow Writing Inside Library Folders** is on in [Server Settings](/docs/admin/settings#files).

Once set up, the card says how much BookCore keeps there. Include that folder in your backups.

## Scanning by Itself

The **Scanning** part sets how the library finds new titles without a scan being started:

- **Notice New Titles by Itself**: BookCore watches the library’s folders and adds new titles as they arrive. A folder on a network drive doesn’t report changes, so BookCore checks it at intervals, and new titles there can take a little longer to appear.
- **Scan by Itself**: **Never**, **Every hour** (at a minute you choose), **Every day** (at a time) or **Every week** (on a day, at a time).

## Details

The **Details** part shows the library’s type, with **Change Type** to give it another. Change Type shows how many titles go from one type to the other before anything changes. Groups, runs and where each title is placed stay as they are, and nothing on disk changes. It can be undone under [Changes](/docs/admin/changes).

**Details Sources…** shows the sources the library asks for details, in order. A library follows the order set under [Details Sources](/docs/admin/details-sources) unless it’s given its own here; **Use the Order Set in Details Sources** goes back to that.

For a library whose titles are kept in groups, such as magazines, **Arrange** links to [Arrange](/docs/admin/arrange) for the library, its folders, and its name patterns.

## Defaults for New Files

**Defaults for New Files**, from the ⋮ menu, gives details to files that arrive in the library from now on: by a scan, by watching, by an upload or from a phone. Titles already there are not changed.

![Defaults for New Files: a value for each detail, marked 1; When to Use it, marked 2; and Try a File Name at the foot, marked 3.](libraries-defaults "Defaults for New Files")

For each detail the library’s type offers **(1)**, such as Language or Tags, give a value and choose when to use it **(2)**:

- **When the File Doesn’t Say**: used only when the file and its name give nothing.
- **Always**: replaces what a file says of itself.

Tags are added to the tags a file has; with When the File Doesn’t Say, they go only to files that have none. A group given here is a suggestion, confirmed in Arrange, used when nothing else names one.

**Save Defaults** saves them as one change, which can be undone under [Changes](/docs/admin/changes).

**Try a File Name** **(3)** shows what a file of a given name would be given, and where each value would come from: the library’s defaults, a name pattern, the file name or its folder. Nothing is added.

## Missing Titles and Hidden Files

Below the cards:

- **Missing Titles**: titles whose files weren’t found in the last scan, with where they were and since when. They’re kept, with everyone’s progress and highlights, and come back when the files do. **Delete All Permanently** deletes them for good, with everyone’s progress, highlights and notes in them; if the files come back, they’re added as new titles.
- **Hidden Files**: files hidden from everyone, for example unwanted copies hidden under [Duplicates](/docs/admin/duplicates). The files aren’t touched. **Unhide** shows one again.

**Titles With Details Missing**, beside the page’s title, opens the Library showing every title that is missing any of its details.
