# Add a Library

Give BookCore a folder of titles to read, and choose what kind of titles it holds.

You need to be an administrator. A library is a set of folders of one type, such as books, comics or magazines. BookCore only reads its folders: it never moves, renames or changes your files.

![The Libraries page: the Add Library row at the top, marked 1; the card of the library Classics, of the type Books, with 9 titles and when it was last scanned, marked 2; its Quick Scan button, the arrow beside it and its ⋮ menu, marked 3; and the card’s parts, Folders (/books/Classics, Read Only), Upload Folder, Scanning and Details, marked 4. The card of Magazines follows.](libraries "Libraries")

## Steps

1. Open **Admin**, then **Libraries**.
2. In the row at the top **(1)**, type a **Library name**, such as Novels.
3. In **Folder**, type where the titles are, as the server sees it, such as `/books/novels`. Or choose **Browse…** to pick a folder on the server, then **Use This Folder**.
4. Leave **Where its files are** at **In a folder of yours**.
5. Under **What the library holds**, choose its type: Books, Magazines, Comics, Tabletop Game Rules, Role-Playing Games, Documents (with the Markdown plugin), or a type of your own.
6. Choose **Add Library**. Its card appears below the others, with 0 titles.
7. On the card, choose **Scan** **(3)**. BookCore reads the folder, and the card shows how many titles it found.

After the first scan, BookCore notices new files in the folder by itself.

## With Docker

In Docker, BookCore sees only the folders it is given. With the Compose file from [Quick Start](/docs/start), your folder is at `/books`: give a library `/books`, or a folder inside it such as `/books/comics`. With `docker/run.sh`, each folder of titles is at the same path it has on the computer. See [Quick Start](/docs/start).

## Different Kinds of Titles

Add a library for each kind: one for books, one for comics, one for magazines. Each type sorts its titles into series or groups in its own way, and offers its own details.

## See Also

- [Scan a Library](/docs/how-to/scan)
- [Libraries](/docs/admin/libraries), for everything on a library’s card.
