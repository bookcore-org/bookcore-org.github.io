# Details Sources

The websites BookCore asks for titles’ details, which are on, and the order they’re asked in.

When you look up a title’s details, BookCore asks these sources in order. Each source comes with a plugin, and is offered while it’s on: Hardcover, Open Library, Google Books, BoardGameGeek, Comic Vine, Grand Comics Database™, RPGGeek (with the BoardGameGeek and RPGGeek plugin) and Metron. Some need a key or an account of your own.

**Wikidata** is a source for authors only: who they are, and their photos, from Wikidata and Wikimedia Commons. The Game Rules plugin also uses it to find a game’s official rules.

![Details Sources: the numbered list, Open Library, Google Books, Hardcover, BoardGameGeek, Comic Vine, Grand Comics Database™, RPGGeek and Metron, each with a checkbox, and Google Books, Hardcover, Comic Vine and Metron marked Not set up, marked 1; the up and down arrows of Open Library, marked 2; and under the list, notes for each source that lacks a setting, such as Comic Vine, “Not given yet: API Key”, with Set Up, marked 3.](details-sources "Details Sources")

## The Order

The list **(1)** is the order sources are tried in. Each source’s checkbox turns it on or off. The up and down arrows **(2)** move a source earlier or later in the list. Changes are saved at once.

This order is used by every library that hasn’t got its own. A library can have its own order, set with **Details Sources…** on its card under [Libraries](/docs/admin/libraries#details), and a type can name the sources asked first for its titles, under [Types](/docs/admin/types#details-and-lookups).

## Setting Up a Source

A source that needs settings, such as a key, is marked **Not set up** in the list, and the notes under the list say what isn’t given yet **(3)**. A source that works without one but does more with it says so too, as BoardGameGeek: “Works without a token for games’ BoardGameGeek links and numbers; add a token to search by name.” Grand Comics Database™ is searched without an account up to 30 times an hour; a free account allows 2,000 a day. **Set Up** goes to its plugin’s page, where the settings are given; see [Plugins](/docs/admin/plugins). Until then, looking up details passes it by. [Doctor](/docs/admin/doctor) also tells you of a source that is on but not set up.

When matches from a look-up are waiting, the page says how many, with a link to [Details Reviews](/docs/admin/details-reviews).
