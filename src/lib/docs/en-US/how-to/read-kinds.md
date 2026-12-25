# What Changes With Each Kind

Books, comics, magazines and game rules are read in the same reader, with a few differences for each.

How you open a title, turn its pages and pick up where you left off are the same for every kind: see [Read a Title](/docs/how-to/read). The reader names what you’re reading in its buttons: **Close Book**, **Search in Issue**, **Close Comic**, and so on.

## At a Glance

- **Books and documents**: text that flows to fit the window, with your choice of colors, font, text size and spacing. Contents, search, highlights and notes, and reading without a connection.
- **PDFs**, such as magazines and game rules: pages as printed. Zoom, fit to the page or its width, and a strip of small pages. Contents and search when the PDF has them.
- **Comics**: pages as drawn, with the same zoom, fit and strip of pages as a PDF, and **Panel by Panel**. No search, highlights or notes.

## Books

EPUB books, and the MOBI, PRC, AZW, AZW3, FB2 and FBZ books BookCore reads as EPUBs, flow to fit the window. You choose how they look:

- In the reading bar, the small **A** and the large **A** make the text smaller or larger.
- In **Reading Settings**, in the reader, or in [your reading settings](/docs/how-to/reading-settings): colors, font, boldness, line spacing, space between letters and margins.
- **Pages on Screen**: two pages side by side when the window is wide enough, or one, or two always. **Follow the Book** shows two when there’s room, unless the book is made for one.
- **Page Turn**: **Page Flip**, which bends the page over like paper; **Slide**; **Instant**; or **Scroll**, one long page.

The place in the reading bar is a percent of the book, because the number of pages changes with the window and the text size.

## Documents

Documents, from a library of the Documents type, are Markdown files. BookCore makes a book of each as it reads it, so a document is read just as a book is, with the same settings, search, highlights and notes. Its top headings are its chapters, in **Contents**. The file itself is never changed.

Documents need the Markdown plugin, which starts off: an administrator turns it on under [Plugins](/docs/admin/plugins).

## PDFs: Magazines, Game Rules and Others

A PDF’s pages look as they were printed, so its text doesn’t reflow, and font and color settings don’t apply. A magazine’s issue and a game’s rulebook are usually PDFs.

![A magazine, Amazing Stories, April 1926, open at its cover, with the strip of small pages along the foot: the page box, showing 1 of 100, marked 1; Zoom in, marked 2, after Zoom out and 100%; Fit width, marked 3, after Fit page; and Pages, marked 4, which shows the strip.](reader-pdf "A magazine, with its pages")

In the reading bar:

- **The page box (1)** shows the page you’re on, of how many. Type a page number and press Return to go there.
- **Zoom out** and **Zoom in (2)** make the page smaller or larger; the percent between them is how large it is. On a phone or tablet, pinch, or double-tap.
- **Fit page** shows the whole page, and **Fit width (3)** fills the window’s width with it.
- **Pages (4)** shows a strip of small pages along the foot. Choose one to go to it.

**Contents** shows when the PDF has a table of contents of its own, and **Search** when it has text to search. A scanned PDF is often a picture of each page, with no text to search.

In **Reading Settings**, a PDF has **Page Turn**, **Page Flip** or **Instant**, and **Pages on Screen**.

## Comics

A comic’s pages are pictures, shown as drawn. It has the same zoom, fit and strip of small pages as a PDF, and no search, highlights or notes.

### Panel by Panel

Read a comic one panel at a time, in reading order, each panel filling the screen. That’s easier on a phone, and easier to follow for anyone who finds a whole page hard to take in at once.

1. In the reader, choose **Reading Settings**.
2. Under **Page Turn**, choose **Panel by Panel**.

Turn as you turn pages: →, Space, a tap or a swipe goes to the next panel, and the page after the last panel. To read every comic panel by panel, choose it for comics under **Page Turn for Each Kind of Library**, in [your reading settings](/docs/how-to/reading-settings).

BookCore finds the panels by the gutters between them. If they look wrong on a page, choose **Panels Look Wrong on This Page**, under **Panels** in **Reading Settings**. That tells the administrator, who can check the page under [Panel Reports](/docs/admin/panel-reports). You can take it back.

### Right to Left

A comic that reads right to left, as manga do, turns that way: ← goes forward, and the panels go from right to left. BookCore follows what the file, its series or its language says.

## Picture Descriptions

When an administrator has connected a model under [Models](/docs/admin/models), BookCore describes pictures: the illustrations in books, the pictures in PDFs, and each panel of a comic.

- **Picture Descriptions**, at the top of the reader, shows how many there are on screen. Choose it to read them, beside the page or in a box you can move.
- A screen reader is always given them.
- To show them at the foot of the screen as you read, turn on **Show Picture Descriptions on Screen** in [your reading settings](/docs/how-to/reading-settings).

A picture that hasn’t been described yet says how long it will be, for example **This page in about 2 min**. Without a model, a picture says **No description: no model on this server describes pictures**.
