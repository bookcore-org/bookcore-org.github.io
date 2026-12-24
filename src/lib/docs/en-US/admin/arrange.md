# Arrange

Check and confirm where each file of a library goes: which magazine, series or game, which issue or number, and which run.

Arrange is for libraries whose titles are kept in groups: magazines, comics, tabletop games, or a type of your own with groups. The Admin menu has an Arrange link for each such library, by its name. BookCore suggests where each file goes, going by what the file says of itself, its folder and its file name. You fix anything that’s off, then confirm it. What you decide is remembered, even if a file is renamed or moved later. Your files on disk are never moved or changed.

![Arrange for a library of magazines: the Library choice at the top, marked 1; a magazine’s rows of issues, with suggested numbers and dates in gray italics, marked 2; and the Confirm All button, marked 3.](arrange "Arrange")

## Choosing the Library

**Library** **(1)** chooses which library to arrange, among those with groups. **Advanced: name patterns** goes to the library’s [name patterns](#name-patterns).

## Folders: Where the Magazines Are

For a library of magazines, this marks which folders hold magazines. Mark a folder as **Magazines** and everything inside it is treated as magazine issues: a folder below it names the magazine, and a folder below that names a run; the files right in it are named from their file names, or by your name patterns. A folder inside can be marked **Books** again. A folder left as it is follows its parent.

## Files Waiting

At the top, what still needs a decision:

- **These Look Like Magazine Issues**: files in folders of books whose names match a magazine you have. **Yes, Place It** makes one an issue of that magazine; **No, It’s a Book** keeps it a book. Nothing is placed unless you say so.
- **New, Not Yet Placed**: files that nothing says the group of. Select them and choose the group below.
- **Standalone Graphic Novels**: graphic novels shown by themselves on the shelf, in no series. To put one in a series, select it and choose the series.

## A Group’s Rows

Each group, such as a magazine or a comic series, lists its files in rows **(2)**: the file, its number, its date or year, its kind (Issue, Annual or Special), and its category or edition where the type has them. A count beside the group’s name says how many rows are **Suggested**, or **All Confirmed**.

Numbers and dates in gray italics are suggested: predicted from how often the magazine comes out, or, for numbers, taken from the number at the end of the file’s name. **Accept** takes one; **Accept all … suggested** takes every one. Or type over them.

A row that is right as it is can be confirmed by itself, or all at once with **Confirm All** **(3)**. Confirmed rows stay as you left them: no scan or pattern changes them.

**Look Up Details** on a row looks for the file’s details from the sources under [Details Sources](/docs/admin/details-sources). A row given details by the library’s defaults says which.

## Changing Several Files at Once

Select files with their checkboxes, or every file of a group with the box at its top. A bar then offers:

- **Kind** and **Category**, with **Apply** to give them to the selected files, and **Confirm** to confirm them.
- **Clear Category** and **Clear Edition**
- **Not Magazine Issues**: treats them as books again; they go back to the library.
- **In No …**: takes them out of their group. They stay in the library, in no group.
- **Place in …**: puts them in a group you choose. For magazines, **Make magazine issues of…** chooses the magazine; BookCore reads each issue’s number and date from its file name.
- **Clear Selection**

## A Group’s Own Page

A group’s own page, such as a magazine’s or a series’ page, has more for administrators. **Edit Details** there changes the group’s name, publisher, edition and cover (picked from one of its own files), **How Often It Comes Out** (Weekly, Every two weeks, Twice a month, Monthly, Every two months, Quarterly, Twice a year, Yearly, or Irregular; or Ended), and its runs, in the order they’re shown. With a frequency, BookCore fills in the numbers and dates that follow from the issues it knows, and can tell when an issue is late. Where it can tell, it suggests one.

Its Actions menu has:

- **Arrange This …**: opens Arrange at the group.
- **… Titles**: how its files are titled, with a pattern such as `{group} #{number}`.
- **Name Patterns for …**, for groups whose files are numbered and dated.
- **Join With Another …**: every file of this group moves into another, and this one is removed afterward.
- **Remove This …**: its files stay in the library, placed nowhere, and no scan puts them back in it. It can be undone under [Changes](/docs/admin/changes).

What you change for a group is kept for it. No file is changed.

## Name Patterns

For file names BookCore doesn’t read by itself, **Name Patterns** describes them. BookCore already reads the common ways files are named; patterns are tried first, in the order shown. A pattern never changes anything you’ve confirmed.

![Name Patterns: Your Patterns, marked 1; the Pattern field with the parts it can use, marked 2; and What It Would Read, the files it matches, marked 3.](arrange-patterns "Name Patterns")

**Your Patterns** **(1)** lists the library’s patterns, each with **Edit** and **Remove**. **New Pattern** adds one:

- **Pattern** **(2)**: what the names look like, with parts in braces, such as `{magazine} {year}-{month}`. The list under it gives every part and what it reads: the group’s name, the run, the number, a four-digit or two-digit year, the month as a name or a number, the day, the edition, the language, a version, a product code, and `*` for anything at all. Everything else is matched as you type it, ignoring capitals. The file ending is left out, and an underscore counts as a space.
- The group and run the files go to, when the name doesn’t say.
- **These Files Are**: issues, annuals or specials, or a category.

**What It Would Read** **(3)** shows, as you type, the files the pattern matches and what it reads from each, with how many files of the library it matches. Nothing changes until you save. After **Save Pattern**, BookCore says how many unconfirmed files match; **Apply to Those Files** places them the way the pattern reads them. They stay Suggested until you confirm them.
