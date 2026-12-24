# Users

Who can sign in, and what they may do: people, groups and roles.

Each person has their own reading places, highlights, notes, collections and settings, and a role, which says what they may do.

::: draft

The page has three tabs: **Users**, **Groups** and **Roles**. Each library’s card under [Libraries](/docs/admin/libraries) says who can see it.

:::

![The Users page: the Add User button, marked 1; the list of users, with each one’s username, email, role and when they were added, marked 2: admin, an Admin, with “You can’t delete yourself.”; and reader, a User, whose Edit and Delete are marked 3.](users "Users")

## Adding a User

**Add User** **(1)** opens a form with:

- **Username**: what they sign in with.
- **Email**
- **Password**: their first password. They can change it on their Account page.
- **Role**: **Reader**, **Librarian** or **Administrator**, described under [Roles](#roles) below. Default setting is Reader.

**Add User** under the form adds them. Choose **Cancel** to close the form.

## The List

Each row **(2)** shows the username with the email under it, the role, and when the user was added. With more than one user, the list can be sorted; the order is remembered for you, on every device.

::: draft

Each row also shows the groups the user is in.

:::

## Editing a User

**Edit** **(3)** opens the row for changes:

- **Email**
- **Role**: changing it asks for **Your Password**, your own, to confirm.
- **New password (optional)**: sets a new password for them, for when they’ve forgotten theirs.

::: draft

**Groups**, in the same row, sets the server groups they’re in.

:::

In your own row, your role can’t be changed, and **Change Your Password in Account** goes to where you change your own password, with the one you have.

**Save** keeps the changes; **Cancel** leaves the row as it was.

## Deleting a User

**Delete** asks for your own password before anything happens. The user can no longer sign in, and their progress, highlights, notes, history, settings and private collections are deleted. You can’t delete yourself.

A deleted user, or a changed role, is listed under [Changes](/docs/admin/changes), but isn’t undone there.

::: draft

## Groups

The **Groups** tab lists the server groups, such as Household or Book Club, with their members. A group has a **Name**, an optional **Description**, and **Members**. Everyone can share with a server group; administrators can let a group see a library and give it roles. Someone added to a group gets what was shared with it at once, and someone taken out loses it at once. See [Make a Group](/docs/how-to/groups).

People can also make groups of their own on their Account page, under My Groups, for their own sharing. Those aren’t listed here.

:::

## Roles

A role is a set of permissions. BookCore has three built in:

- **Reader**: reads, and keeps their own places, highlights, notes, collections and settings. No Admin pages.
- **Librarian**: also looks after libraries and titles, in Admin: Libraries, Types, Arrange, Import from Other Programs and Details Sources; and Duplicates, Details Reviews, Panel Reports and editing titles’ details.
- **Administrator**: every permission: also Users, Reading Defaults, Changes, Plugins, Models, Settings, Status, Doctor and Backups.

Someone with a role sees only the Admin pages it opens, and the server checks every permission itself, on the web and in the apps. See [Give People Roles](/docs/how-to/roles).

::: draft

The **Roles** tab lists the roles, built in and any you make, and a role can be given to groups as well as people.

:::

## App Passwords

Reading apps such as KOReader, Panels or Thorium read titles through the OPDS Feed plugin, and sign in with an app password, which each person makes on their Account page, under Reading Apps. Under a user who has any, **App Passwords** lists them, with when each was last used. **Revoke** stops one from working.

> Make a second administrator. If the only administrator’s password is lost, nobody can reach the Admin pages. [Doctor](/docs/admin/doctor) reminds you when there’s only one.
