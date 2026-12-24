# Import from Other Programs

Bring another program’s library into BookCore: each title’s details, how far people read it, and their shelves.

Each importer is a plugin of its own: BookOrbit, Calibre (and Calibre-Web), Calibre-Web Automated, Codex, Goodreads, Grimmory or BookLore, Kavita, Komga, KOReader, KOReader Sync Server, OPDS catalogs, Readest, StoryGraph, Stump and Tome. Each brings what that program keeps: details, reading progress, finished titles, shelves as collections, highlights and notes, reading time, ratings or reviews. An importer whose plugin is off isn’t listed; turn it on under [Plugins](/docs/admin/plugins), where it’s named as “Calibre and Calibre-Web Import”, “Goodreads Import” and so on.

Nothing is changed in the other program. Titles are matched to the titles BookCore has already; the files of titles not here can be copied over, only into a folder you choose and confirm. You review everything first, and the import can be undone as one change.

![The Calibre importer: “Brings in: Details, Reading Progress, Finished Titles, and Shelves as Collections”, marked 1; its Calibre Library Folder setting, not set yet, with its own Save, marked 2; its optional Calibre-Web Database setting; and Read Library, not yet available, marked 3, with “Fill in every setting to read it.” Goodreads follows below.](import "An importer")

## Reading the Other Library

Each importer says what it brings in **(1)** and asks for what it needs **(2)**, such as the other program’s address and a sign-in, where its library is, or the file it exported. Each setting has its own **Save**. Calibre, for example, asks for the folder that holds its metadata.db, and, optionally, Calibre-Web’s app.db for what its people finished or read, and their shelves. A password or key can be remembered, stored encrypted on the server; unchecked, it’s used until the server restarts and never stored.

**Read Library** **(3)** is available once every setting it needs is filled in. It reads the other program’s library, which can take a few minutes for a large one. Nothing is brought in yet. **Earlier Imports** lists those read before.

## Reviewing an Import

When it has been read, the import is ready for review.

- **What to Bring In**: which of details, reading progress, finished titles, shelves, highlights and the rest to bring.
- **Details a Title Has Already**: **Keep Them; Fill In Only What Is Missing**, or **Replace Them**.
- **People**: whose reading and shelves go to whom here, or to **Nobody**. Nobody’s reading goes back: only reading further, and finishing, is brought in.
- **Where Files Go**: the library whose folder files are copied into. Files are copied only into a library’s folder of BookCore’s own that BookCore can write to; your other folders are never written to.

**Titles There** lists the other program’s titles, by how they were matched: **Matched** (by the same file, the same place, the same ISBN, or the same title and authors), **Unsure**, **Not Found Here**, and **Unchanged Since Last Time**. For each, **Which Title Here** sets or changes its match, or **None of Them**. A title not found here can have its file brought over with **Bring File Over**, and a cover from the other program can be used with **Use Cover at …**.

Highlights whose words aren’t in this title’s copy are listed under **Couldn’t Be Placed**. They’re kept, and the reader lists them among the highlights it can’t show.

**Bring In** brings in the titles chosen, as one change, which [Changes](/docs/admin/changes) can undo. If files are to be copied, you confirm the folder first. Undoing the import deletes only the files it copied, and only while they’re unchanged. **Forget This Import** drops the import without bringing anything in.
