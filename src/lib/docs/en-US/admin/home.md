# Admin Home

Where administrators start: what needs attention, every Admin page by group, and the server at a glance.

Only administrators see Admin. Open it from **Admin**, set apart at the foot of the rail on the left of every page, with a badge for how many things wait in all. On a wide screen, the Admin menu stays beside each Admin page; on a phone, it’s folded above the page under **Menu**.

If BookCore was reached over plain http from outside your home network, a red box at the top of every Admin page says when, from where, and how to put BookCore behind https. **Hide for 7 Days** hides it; it comes back if it happens again. A second red box lists any addresses for phones that use plain http on the internet. Neither is in the pictures here.

![Admin home: the Find a Setting field at the top, marked 1; Needs Your Attention, with 8 Details Reviews, 2 Possible Duplicates, 2 Panel Reports and 1 from Doctor, each with a link, marked 2; the cards of Everything in Admin, marked 3; and Server at a Glance at the bottom, marked 4.](admin-home "Admin home")

## Find a Setting

Type two letters or more of a setting’s name **(1)**, and the settings that match are listed, each with where it is, as “Server › Settings › Sign-In”. Choose one to go straight to it. Words in a setting’s help count too, so “phone” finds Server Name. Plugins’ settings are found as well.

Use the Up and Down arrow keys to move from the field through the list, and Escape to go back to the field. Find a Setting is also at the top of [Server Settings](/docs/admin/settings).

## Needs Your Attention

What is waiting for you **(2)**, with how many and a link to where it’s dealt with:

- **Details Reviews**: details found for titles, waiting for your choice. See [Details Reviews](/docs/admin/details-reviews).
- **Possible Duplicates**: sets of titles that look like copies of each other. See [Duplicates](/docs/admin/duplicates).
- **Panel Reports**: comic pages people said look wrong. See [Panel Reports](/docs/admin/panel-reports).
- **Doctor**: checks that found something to look at. See [Doctor](/docs/admin/doctor).
- **Scan Failed**: a library whose last scan stopped before it was done, with the reason. See [Libraries](/docs/admin/libraries).

The counts update as things change, without reloading the page. The same counts show as badges beside the pages in the Admin menu. When nothing is waiting, the box says “Nothing needs your attention.”

## Everything in Admin

Every Admin page, in the same groups as the Admin menu **(3)**:

- **Library**: what the server holds and how it is described. [Libraries](/docs/admin/libraries), [Types](/docs/admin/types), [Arrange](/docs/admin/arrange) (one link for each library whose titles are kept in groups, such as magazines), [Duplicates](/docs/admin/duplicates), [Details Reviews](/docs/admin/details-reviews), [Panel Reports](/docs/admin/panel-reports) and [Changes](/docs/admin/changes).
- **People**: who can sign in, and what they start with. [Users](/docs/admin/users) and [Reading Defaults](/docs/admin/reading-defaults).
- **Connections**: bringing titles in, and letting apps reach them. [Import from Other Programs](/docs/admin/import) and [Details Sources](/docs/admin/details-sources).
- **Extensions**: plugins and the models some of them use. [Plugins](/docs/admin/plugins), a page for each plugin with settings (such as Google Books, Hardcover, Comic Vine, OPDS Feed and Comic Panels), and [Models](/docs/admin/models).
- **Server**: how BookCore itself runs. [Settings](/docs/admin/settings), [Status](/docs/admin/status), [Doctor](/docs/admin/doctor) and [Backups](/docs/admin/backups).

## Server at a Glance

Four facts about the server **(4)**:

- **Version**: the version of BookCore and its build number.
- **Titles**: how many titles are on the shelves, in every library. A title kept in several versions counts once.
- **Disk Free**: the free space on the disk that holds BookCore’s data folder.
- **Last Backup**: when the newest backup in the data folder was made, or “None yet”.

**Open Server Status** goes to [Status](/docs/admin/status) for the full picture.
