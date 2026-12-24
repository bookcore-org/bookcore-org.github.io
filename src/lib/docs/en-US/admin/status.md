# Server Status

How the server is doing right now: memory and disk, work in hand, requests, comic panels, and a history of how much of the computer BookCore uses.

The page updates by itself every few seconds. **Pause** stops the updates, for reading the numbers; **Resume** starts them again. At the top: the version and build of BookCore, how long it has been running, and when the page was last updated.

![Server Status: Memory and Disk, marked 1; Work in Hand, marked 2; and Requests, marked 3.](status "Server Status")

## Memory and Disk

**(1)**

- **Memory in use** now, and the **Most used since it started**.
- **Memory limit of its container**, under Docker, and **Memory of the computer**.
- The size of the **Database**, and of **Covers, pages and search**.
- **Free Room on the Disk**
- The cache: chapters and pages made ready to read. **Clear the Cache** is safe: everything is made again when it’s needed, so titles may open more slowly for a while.

## Work in Hand

**(2)** What the server is doing in the background: a library being scanned or waiting to be, titles being prepared for reading, look-ups of details waiting, changed files waiting to be scanned, and titles described ahead of time. It says how many folders are watched for changes. **Work of plugins** shows each plugin’s work: how much it’s working on, how much waits, how fast it goes, and the memory it uses.

## Requests

**(3)** Counted since the server started: requests answered, how quickly (half within, and 95 in 100 within, a time), and server errors. Times are the time the server took to begin its answer. Below are the requests that have taken the most time in all, and the requests that took longer than a second, with when and how long.

## Panels

How finding comic panels is going, over every page looked at: pages, comics, panels on a page on average, pages said to look wrong, and how long the finder takes. Tables show how the pages came out (panel by panel, or whole and why), how each page’s panels were chosen, and the numbers by comic and by day, with the pages people said look wrong. **Reported Pages Waiting** goes to [Panel Reports](/docs/admin/panel-reports).

## History

How much of the computer BookCore used, to tell how large a server it needs: memory, processor use, requests and how long they took to answer, connections, people signed in, and work waiting. Choose a **Period**, from 30 minutes to a year. It says the most memory used in the period, and when, and whether a scan was running then.

The charts can be read with the left and right arrow keys. **Show as a Table** shows the numbers as a table instead, and **Download as CSV** saves them. It’s kept by the minute for a week, by the hour for 90 days, and by the day for a year. It can be turned off under [Server Settings](/docs/admin/settings#usage-history).
