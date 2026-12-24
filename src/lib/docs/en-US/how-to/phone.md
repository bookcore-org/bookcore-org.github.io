# Sign In on the Phone App

Sign in to the BookCore app on your phone by scanning a code, with no password to type.

The BookCore app for iPhone and iPad is coming soon, and Android follows: see [Apps](/apps). It reads from your own BookCore, and keeps titles on the phone to read offline.

![Sign In on Your Phone, on the Account page: the QR code, blurred here, and the Code beside it, eight letters and digits, marked 1, with how long it still works; Advanced, marked 2; and Make a New Code.](howto-phone "A sign-in code")

## Steps

1. In a browser, sign in to BookCore and open **Account**, from your name at the top of any page.
2. Under **Sign In on Your Phone**, choose **Show a Sign-In Code**.
3. In the app on your phone, scan the QR code. Or type the **Code** **(1)** shown beside it.
4. You’re signed in on the phone as yourself.

A code works once, for 5 minutes. **Make a New Code** gives another, which replaces it.

## Which Address the Phone Uses

The code holds the addresses the phone can reach BookCore at. The phone tries them in order and uses the first that answers. **Advanced** **(2)** lists them: leave out any it shouldn’t use, and choose **Try First** for the one to try first.

An administrator gives BookCore its addresses with `BOOKCORE_ADDRESSES`, such as `http://192.168.1.20:6060,https://books.example.org` (see [Quick Start](/docs/start#phones-and-reading-apps)). Plain `http://` addresses on the internet are always left out.

## At Home Without a Code

On your home network, the app can find BookCore by itself, as long as BookCore can announce itself there. In Docker on a Mac or Windows it can’t, because Docker runs BookCore in a small virtual machine whose network is apart from your home network, so the announcement never reaches your phone. Use the code instead. **Admin › Doctor** says whether phones can find BookCore, and if not, why.

## Away from Home

See [Read Away from Home](/docs/how-to/away-from-home).
