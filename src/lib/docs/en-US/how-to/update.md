# Update BookCore

Move to a newer BookCore, with a backup first.

You need the computer BookCore runs on, and a terminal. Updating brings the database up to date by itself; your book files are never touched.

::: draft

## With the Ready-Made Image

If you set up BookCore with `compose.yaml` and the image, as in [Quick Start](/docs/start), then in the folder with `compose.yaml`:

1. Stop BookCore, and copy its data somewhere safe:

   ```bash
   docker compose down
   cp -a data ../bookcore-data-before-update
   ```

2. Download the new version and start it:

   ```bash
   docker compose pull
   docker compose up -d
   ```

3. Open BookCore in your browser. The first start after an update can take a little longer.

If `compose.yaml` names a version instead of `latest`, change it to the new one before `docker compose pull`.

:::

## Built from Its Code

If you built BookCore from its code with `docker compose`, then in its `docker` folder:

1. Stop BookCore, and copy its data somewhere safe:

   ```bash
   docker compose down
   cp -a data ../../bookcore-data-before-update
   ```

2. Get the new code, then build and start it:

   ```bash
   git pull --recurse-submodules
   docker compose up -d --build
   ```

3. Open BookCore in your browser. The first start after an update can take a little longer.

## With docker/run.sh

If you set up BookCore with `docker/run.sh`, from the folder of BookCore’s code:

1. Get the new code with `git pull --recurse-submodules`.
2. Run `docker/run.sh update`.

It builds the new version, takes a backup named `before-update` while BookCore still runs, then starts the new version and tidies old images. If the backup fails, the update stops and the running BookCore is left as it is. While an update runs, no restore can be started under **Admin › Backups**.

`docker/run.sh status` says which commit is running, and `docker/run.sh logs` shows what it has written.

## If Something Goes Wrong

The backup taken before the update is listed under **Admin › Backups**, as **Before updating to build** and a number: see [Back Up and Restore](/docs/how-to/backups). Without the website, `docs/docker.md` in BookCore’s code says how to put a backup in place by hand.
