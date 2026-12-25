# Quick Start

Install BookCore with Docker, make the first account, add a library, and set up the rest.

BookCore isn’t ready to download yet. From its first release, it comes as a ready-made image, `ghcr.io/bookcore-org/bookcore`; until then, you can build it from its code. You need a computer that stays on, such as a home server, a mini PC or a NAS, with [Docker](https://docs.docker.com/get-docker/) and Compose (Docker Desktop has both).

To see it first, without installing anything, try the [demo](https://demo.bookcore.org): sign in with the name `demo` and the password `demo`.

::: draft

## Get BookCore

Make a folder for BookCore, such as `bookcore` in your home folder, and in it a file named `compose.yaml`:

```yaml
services:
  bookcore:
    image: ghcr.io/bookcore-org/bookcore:latest
    hostname: bookcore
    ports:
      - "6060:6060"
    volumes:
      - ./data:/app/data
      - ${BOOKS_DIR}:/books:ro
    environment:
      - PUID=${PUID:-1000}
      - PGID=${PGID:-1000}
    restart: unless-stopped
```

`latest` is the newest release. To stay on one release, put its version, such as `v1.0.0`, in place of `latest`.

:::

## Say Where Your Titles Are

In the same folder, make a file named `.env` that says where your titles are. On Linux, also give the user and group that can read them; `id -u` and `id -g` tell you yours:

```
BOOKS_DIR=/path/to/your/books
PUID=1000
PGID=1000
```

What is mounted into BookCore:

- Your folder of titles, at `/books`, **read-only**: BookCore can’t change your files.
::: draft

- `data`, beside `compose.yaml`, BookCore’s own data: the database, the covers and the key for signing in. This is the folder to back up. Keep it on a disk of the computer itself, not on a network share, where the database can break.

:::

## Start It

::: draft

```bash
docker compose up -d
```

Docker downloads the image the first time. If the page doesn’t open afterward, `docker compose logs` says what went wrong.

:::

### Building It from Its Code Instead

To build BookCore yourself, you also need [Git](https://git-scm.com). Get the code, with the readers it includes, and go to its `docker` folder:

```bash
git clone --recurse-submodules https://github.com/hiive/bookcore.git
cd bookcore/docker
```

Its `docker-compose.yml` is already there. Make the same `.env` in that folder, then build and start it:

```bash
docker compose up -d --build
```

The first build takes some minutes. BookCore’s data is then in `docker/data`.

## Make the First Account

Open <http://localhost:6060>, or port 6060 at the computer’s address from another computer. BookCore asks for the first account, which is the administrator’s.

![The first page of a new BookCore: “Welcome to BookCore. Create the admin account to get started.”, with Username, Email, Password and Create Admin Account.](start-first-account "The first account")

Type a **Username**, **Email** and **Password**, then choose **Create Admin Account**. Do this right away if others can reach the computer.

## Add a Library

1. Open **Admin**, then **Libraries**.
2. Give the library a name, give it the folder `/books`, which is where BookCore sees your folder, and choose what it holds.
3. Choose **Add Library**, then **Scan** on its card.

For different kinds of titles, add a library for each, with a folder inside it, such as `/books/comics`. After the first scan, BookCore notices new files by itself. See [Add a Library](/docs/how-to/add-library).

## First Settings

Under **Admin › Settings**, answer **Can This Server Be Reached From the Internet?**. BookCore then recommends how often a sign-in is renewed: 5 minutes on the internet, 60 at home only. See [Server Settings](/docs/admin/settings).

Then, as you need them:

- **People**: add an account for each person under **Admin › Users**, and make a second administrator. See [Add a User](/docs/how-to/add-user).
- **Backups**: BookCore backs up its database every day at 3 AM, and keeps the newest 3 daily backups. Check them under **Admin › Backups**. See [Back Up and Restore](/docs/how-to/backups).
- **Details**: titles get their details from their files. To look up more at Open Library and other sources, see [Look Up a Title’s Details](/docs/how-to/look-up-details).
- **Health**: **Admin › Doctor** checks the whole setup and says what to fix.

## Phones and Reading Apps

- **Phones**: give BookCore the address phones reach it at, so that it goes in their sign-in code. Under `environment` in `compose.yaml` (`docker/docker-compose.yml` when built from its code), add `BOOKCORE_ADDRESSES=http://192.168.1.20:6060` with your computer’s address, then `docker compose up -d`. See [Sign In on the Phone App](/docs/how-to/phone).
- **Reading apps** such as KOReader, Panels or Thorium: turn on the OPDS Feed plugin. See [Connect a Reading App](/docs/how-to/opds).
- **Kobo e-readers**: turn on the Kobo Sync plugin. See [Sync a Kobo](/docs/how-to/kobo).
- **Away from home**: use Tailscale or a reverse proxy with HTTPS, never plain HTTP. See [Read Away from Home](/docs/how-to/away-from-home).

## Updates

See [Update BookCore](/docs/how-to/update): BookCore’s data is copied first, then the new version is downloaded, or built, and started.

## More Ways to Set It Up

For several folders of titles, a BookCore that already has libraries, or one on another computer, `docker/run.sh` shows every folder to BookCore at its own path, read-only, and can take backups and update by itself. `docs/docker.md` in BookCore’s code goes through it, and `docs/home-server.md` through a home server with its titles on a network share.
