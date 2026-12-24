# Connect a Reading App

Read your titles in apps such as KOReader, Panels, Chunky or Thorium, through BookCore’s OPDS feed.

OPDS is a way for reading apps to browse a library, search it and download from it. Each person connects their own apps, with an app password.

## Turn On the Feed (an Administrator, Once)

![On and Off, in Plugins: OPDS Feed, “Lets reading apps such as KOReader, Panels or Thorium browse, search, download and stream the titles each person may see, signed in with an app password.”, with its switch on, marked 1.](howto-plugin-switch "The OPDS Feed switch")

1. Open **Admin**, then **Plugins**.
2. Under **On and Off**, turn on **OPDS Feed** **(1)**.
3. Its page, under **Plugins** in the Admin menu, chooses what the feed offers: the feed versions, search, filters and sorting, page streaming, reading position sync, and which kinds of file.

## Connect an App

![Reading Apps, on the Account page: OPDS Feed, with the address for OPDS 1.2 (most apps) and its Copy button, marked 1, the address for OPDS 2.0 (Thorium and newer apps), and your username; App Passwords, with Reader on Tablet, made and last used; the App Name field, marked 2; and Make App Password, marked 3.](howto-opds "Reading Apps")

1. Open **Account**, from your name at the top of any page.
2. Under **Reading Apps**, **OPDS Feed**, choose **Copy** beside an address **(1)**: **OPDS 1.2** for most apps, **OPDS 2.0** for Thorium and newer apps.
3. Under **App Passwords**, type an **App Name** **(2)**, such as KOReader on Kobo, then choose **Make App Password** **(3)**.
4. Copy the app password shown. It’s shown only once.
5. In the app, add an OPDS catalog with the address, your username, and the app password.

The app then lists your libraries, new titles and what you’re reading. It sees the titles you may see.

## Stop an App

Under **App Passwords**, **Revoke** stops that app’s password from working. Changing your password with **Also Sign Out Reading Apps** ticked revokes them all. An administrator can see and revoke everyone’s under [Users](/docs/admin/users#app-passwords).

## Away from Home

An app on your home network can use the address as it is. To reach BookCore from anywhere, see [Read Away from Home](/docs/how-to/away-from-home).
