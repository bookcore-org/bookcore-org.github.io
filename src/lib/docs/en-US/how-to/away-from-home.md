# Read Away from Home

Reach your BookCore safely from anywhere: with Tailscale, a private network, or a reverse proxy that serves HTTPS.

At home, BookCore works over plain `http://`. Beyond your home network, never use plain HTTP: your password and sign-in travel unencrypted, where anyone along the way can read them. BookCore warns administrators when it sees this. [Reaching BookCore from Outside Your Home](/help/reaching-bookcore-from-outside) says why, and what to use instead.

## With Tailscale

[Tailscale](https://tailscale.com) joins your phone and BookCore’s computer in a private network of your own, a tailnet. You reach BookCore at an `https://` address of its own, as if you were at home, and nothing is opened to the internet. With BookCore in Docker and `docker/run.sh`:

1. In the Tailscale admin console, under **DNS**, turn on **MagicDNS** and **HTTPS Certificates**.
2. Under **Settings**, **Keys**, make an auth key, for one use.
3. Add these lines to `docker/local/bookcore.env`, with your key:

   ```
   TAILSCALE=on
   TAILSCALE_HOSTNAME=bookcore
   TS_AUTHKEY=tskey-auth-...
   ```

4. Run `docker/run.sh up`. It says BookCore’s address on the tailnet, such as `https://bookcore.your-tailnet.ts.net`.
5. In the admin console, under **Machines**, turn off key expiry for `bookcore`, so it stays joined.
6. Put Tailscale on your phone, signed in to the same tailnet, and sign in to the BookCore app with a [sign-in code](/docs/how-to/phone): the code gives the phone the Tailscale address first.

BookCore stays reachable at home as before. The full guide, with what to do when it doesn’t work, is `docs/tailscale.md` in BookCore’s code.

## With a Reverse Proxy

For a domain of your own, a reverse proxy such as [Caddy](https://caddyserver.com) serves BookCore over HTTPS, with a certificate it gets and renews by itself:

```
books.example.org {
    reverse_proxy localhost:6060
}
```

Then tell BookCore about it, in its settings:

- `FORWARDED_ALLOW_IPS=127.0.0.1,` and the proxy’s address, so that BookCore takes the proxy’s word for who is asking. **Admin › Doctor**, opened through the proxy, names the address.
- `BOOKCORE_ADDRESSES=https://books.example.org`, so that phones are given it in their sign-in code.

## Check It

Open **Admin › Doctor**. Under **Network and sign-in** it says whether the page came over HTTPS, whether a proxy tells BookCore who asked, and whether each address in `BOOKCORE_ADDRESSES` reaches this BookCore.

## See Also

- [Sign In with Tailscale](/docs/how-to/tailscale-sign-in), to sign in on the tailnet without a password.
