# Give People Roles

Choose what each person may do: read only, run the whole server, or something in between.

::: draft

You need to be an administrator. A role is a set of permissions, given to a person or to a group. Someone with several roles, their own and their groups’, has every permission of each.

## The Built-In Roles

- **Administrator**: every permission. Administrators also always see every library.
- **Reader**: reads, and keeps their own places, highlights, notes, collections and settings. No Admin pages.

## Make a Role

For someone who should look after titles but not people or backups, for example, make a role such as Librarian.

1. Open **Admin**, then **Users**, then **Roles**.
2. Make a new role, and give it a name.
3. Tick its permissions:
   - **Manage Libraries**: add, change and scan libraries.
   - **Edit Titles’ Details**
   - **Upload Titles**
   - **Review Duplicates**
   - **Manage Users**: people, groups and roles.
   - **Restore Backups**
   - **Manage Plugins**
   - **Change Server Settings**
   - **See Doctor**
4. Save it.

Someone with a role sees only the Admin pages its permissions open. The server checks every permission itself, on the web and in the apps.

## Give a Role

Give it to a person when you [add them](/docs/how-to/add-user), or later with **Edit** on their row under **Admin › Users**. To give it to many people, give it to a [group](/docs/how-to/groups): everyone in the group has it, and someone taken out of the group loses it.

Changing someone’s roles asks for your own password, to confirm, and is listed under [Changes](/docs/admin/changes).

:::

## See Also

- [Users](/docs/admin/users)
- [Make a Group](/docs/how-to/groups)
