On your home network, BookCore can be used over plain `http://`. Beyond it, never
use plain http: everything sent, your password and the sign-in tokens included,
travels unencrypted, and anyone along the way can read it or take over your
account. BookCore warns administrators in the web app when it sees this.

Use one of these instead:

- **A private network** such as [Tailscale](https://tailscale.com): your phone
  and BookCore's computer join it, and you reach BookCore as if you were at home.
  Nothing is opened to the internet.
- **A reverse proxy that serves https**, such as [Caddy](https://caddyserver.com),
  which gets and renews a certificate by itself. For a domain of your own:

  ```
  books.example.org {
      reverse_proxy localhost:6060
  }
  ```

  Then set `FORWARDED_ALLOW_IPS` to the proxy's address, and list
  `https://books.example.org` in `BOOKCORE_ADDRESSES` so that phones are given it.

Addresses in `BOOKCORE_ADDRESSES` that are plain http on the internet are left
out of the QR codes phones scan.
