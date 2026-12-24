# Types

What each kind of library holds: its words, the categories of its files and the fields its titles have.

Every library has a type, such as Books, Magazines, Comics, Tabletop Game Rules, Role-Playing Games or Documents. A type says what its titles are called, how its files are kept together, what each title has besides its usual details, and how BookCore reads its file names. Changes to a type apply to every library of that type, at once.

![The Types page: the New Type form, with Name, Start From, New Type and Import…, marked 1; the list of types, Books and Magazines built into BookCore, Comics from the plugin “comics”, and Tabletop Game Rules and Role-Playing Games from the plugin “game_rules”, each with how many libraries are of it, marked 2; and the Edit and Export buttons of Books, marked 3.](types "Types")

## The List of Types

Each type in the list **(2)** shows its name, how many libraries are of it, and where it comes from:

- **Built into BookCore**
- **From the plugin “…”**: added by a plugin, as Comics is by “comics”, Tabletop Game Rules and Role-Playing Games are by “game_rules”, and Documents is by “markdown”.
- **Made here**: made by an administrator.

**Changed here** marks a built-in or plugin type that has been changed on this server.

Beside each type **(3)**:

- **Edit** opens the type’s page, below.
- **Export** saves the type as a file, to keep or to use on another BookCore.
- **Remove** removes a type made here. A type a library is of can’t be removed.

## Making a Type

**New Type** **(1)** makes a type of your own:

- **Name**: what the type is called.
- **Start From**: **Nothing**, or **A copy of** another type, to start with its words, categories and fields.

**Import…** makes a type from a file exported from BookCore.

## Editing a Type

A type’s page has these parts. **Save Type** at the foot saves them all. If something needs fixing first, the page says how many things and marks each one. For a built-in or plugin type, **Reset to the Original** undoes every change made here; categories titles have, and the values of fields, are kept.

![The page of the Comics type, at its Words: a row for each word (Name, A Title, Titles, A Group, Groups, Series) with a column for each of English, French, Italian and Spanish, and the gender of each French and Italian word, marked 1.](types-edit "A type’s words")

### Words

How the type and its titles are named, in each language **(1)**: its name, and the words for a title and titles; for a type that keeps files in groups, also a group and groups, a run and runs. Where a language gives words a gender, choose it for each word. A line under them shows how the words read, as “a library of Comics, with 12 Issues”. **Use the Original** puts back a word from the plugin or BookCore.

### Icon

The icon shown beside the type’s name: an SVG drawing in one color, which takes the color of the text around it. **Choose an SVG File…**, **No Icon**, or **Use the Original Icon**.

### Libraries

Which libraries can be made this type: **Every Library**, or **Only These Libraries**. A library that is of the type already keeps it.

### What It Holds

- **Name in Addresses**: the type’s series are at /series/*name*/. Lower-case letters, digits and hyphens; no other type may have it.
- **Each File Is**: a book, a comic, an issue, a document or an item. This chooses the words the reader and the rest of BookCore use.
- **Cover Shape**: Portrait, Square, Box, Landscape or A4 page.
- **File Endings**: the kinds of file the type’s libraries hold.
- **How Files Are Kept**: **Single Documents** (each file is by itself), **Groups of Documents** (files are gathered into groups, as a game’s rules are), or **Groups, with Parts Inside** (groups are divided further, as a magazine is into runs).
- **They Come Out One After Another**: for groups whose files are numbered and dated, as magazines and comics are.
- **Groups Can Be in Series**, **Can Be Graphic Novels**, and **Pages Are Made of Panels**: for comics and others like them. Panels lets titles be read panel by panel.

### Categories

The kinds of file a group has, in the order they’re shown, such as Rulebook, FAQ and Errata for a board game. **Name Words** are the words in a file’s name that give its category, separated by commas. A category titles have can be hidden, or its titles moved to another, but not removed while they have it.

### Fields

What each title of the type has besides its usual details, such as the imprint and story arcs of a comic, or the product code of a role-playing book.

![The Fields of the Comics type: the field Imprint, of the kind Text, with its name in English, French, Italian and Spanish, Each Person Has Their Own, the boxes Required, On Cards, Searchable, Filterable and Sortable, where it is Shown, Hidden, and Move Up and Move Down, marked 1.](types-fields "A type’s fields")

For each field **(1)**:

- **Kind**: Text, Long text, Whole number, Number, Rating, Yes or no, Date, One choice, Several choices, or Link. One choice and Several choices have their **Choices**; a Rating has its **Out Of**, **Shown As** Stars or a Number.
- **Required**, **On Cards**, **Searchable**, **Filterable** and **Sortable**
- **Shown**: With the details, Under the title, At the foot of the page, or Only when editing.
- **Each Person Has Their Own**: each person gives their own value, as their own rating. This can’t be changed once the field is saved.
- **Hidden**: not shown, but its values are kept.
- **Move Up** and **Move Down**: the order fields are shown in.

A field with values can be hidden, which keeps the values, or its values moved to another field before it’s removed. Changing a rating from out of 5 to out of 10, or back, asks first, as every rating given is doubled or halved.

**Fields Plugins Add** lists fields a plugin gives the type. Their words and settings can change here, and they can be hidden; what they hold stays as the plugin says.

### Reading Names

- **Name Patterns, One per Line**: what file names look like, in every library of the type, tried after a library’s own patterns.
- **Also Read Names as These Types Do**: borrows another type’s reading of names.
- **Title Patterns, One per Line**: offered first when choosing how titles are shown.

### Details and Lookups

**Sources Asked First**: the sources of details asked first for titles of this type, in order. The others follow in the order set under [Details Sources](/docs/admin/details-sources); a library can have an order of its own.

### Examples and File Names

**Examples** are made-up files, shown to an administrator arranging files of this type, with the category and number each would have.

**File Names** sets the words and patterns read from the names of files and their folders. Files are never renamed or moved. Under it, **Try the Names** shows what BookCore reads from each name: title, number, year, edition, language and version. Give your own names to try, one per line, or leave the box empty to try names of files in the type’s libraries. No file is opened.

### Preview

Made-up pages in the type’s words, as they are now, in any language BookCore speaks: a way to check the words before saving.
