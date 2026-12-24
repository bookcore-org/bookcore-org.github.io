# Plugins

Turn plugins on and off, and open each plugin’s own settings.

Plugins add types of library, kinds of file, sources of details and tools. Much of BookCore is made of them: reading EPUB and PDF files, comics, panels, tabletop games, looking up details, importing, the OPDS feed for reading apps, and more. See the site’s [Plugins](/plugins) page for what comes with BookCore.

![Plugins: the plugins’ own pages at the top, marked 1; and On and Off, the list of plugins with a switch for each, marked 2.](plugins "Plugins")

## The Plugins’ Pages

At the top **(1)**, each plugin with settings has a page, with what it’s for. The same pages are listed in the Admin menu under Plugins, by the plugin’s name. A plugin that gets information from other websites says so.

A plugin’s page holds its settings, such as a key for a source of details, which libraries a tool works on, or what the OPDS feed offers. Each setting is saved by itself. A setting given in the server’s environment says so, and can’t be changed here. A key or password is never shown again once given: **Set. Type a new one to replace it.** Choose **Remember This** to store it, encrypted, on the server; unchecked, it’s used until the server restarts and never stored. Some pages also have actions, such as starting a piece of work, with its progress, and lists of what the plugin found.

**Find a Setting**, on Admin home and Server Settings, finds plugins’ settings too.

## On and Off

**On and Off** **(2)** lists every plugin, with what it does and a switch:

- **Off** stops the plugin: its pages, actions and background work are stopped. Its settings and files are kept, and turning it on again brings it back as it was. A library whose plugin is off is seen only by administrators, and its titles can’t be opened.
- A plugin BookCore needs can’t be turned off, and says so.
- **Not Loaded** marks a plugin that failed to start, with why. What it adds is missing until it’s fixed; [Doctor](/docs/admin/doctor) also says so.

Turning a plugin on or off is listed under [Changes](/docs/admin/changes).
