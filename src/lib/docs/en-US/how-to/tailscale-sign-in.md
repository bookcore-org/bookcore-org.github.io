# Sign In with Tailscale

Let people on your tailnet sign in to BookCore as themselves with one press, without a password.

This needs BookCore on your tailnet first: see [Read Away from Home](/docs/how-to/away-from-home#with-tailscale). Tailscale tells BookCore who is asking, and BookCore signs them in as the account their Tailscale login is linked to. The settings below appear once BookCore is reached over Tailscale.

## Turn It On (an Administrator, Once)

1. Open BookCore at its tailnet address, `https://`, and sign in.
2. Open **Admin**, then **Settings**.
3. Under **Sign-In**, turn on **Tailscale Sign-In**, and save.

## Link Each Person’s Tailscale Login

A Tailscale login is the name someone signs in to Tailscale with, such as `ada@example.com`. Nobody gets an account just by being on the tailnet: each login is linked to an account first.

- **Each person, themselves**: open BookCore at its tailnet address, sign in with your password, open **Account**, and under **Ways to Sign In** choose **Link Tailscale Login**.
- **Or an administrator**: in **Admin › Users**, under the person, add it under **Tailscale Logins**.

From then on, the sign-in page at the tailnet address shows **Continue as** them. A login nobody has linked is told how to link it. Administrators signed in this way give their password once before Admin opens.

## Without the Press

**Sign In Without Asking**, under the same setting, signs people in at once. After someone signs out in a browser, it asks again there, so that signing out on a shared computer still means something.

## Unlink

Under **Ways to Sign In** on the Account page, **Unlink** removes a link. Your password stays as it is.

## On Linux

There, BookCore is on the computer’s own network, so that phones at home find it, and any program on that computer could pass on a request and say it is anyone. **Settings** then shows **Allow on the Computer’s Own Network**: turn it on only if you trust every program on that computer. Under Docker Desktop, on a Mac or Windows, the switch isn’t shown, as nothing else can reach BookCore that way.
