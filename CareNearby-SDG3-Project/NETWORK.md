# NETWORK.md — complete after publishing

Do not invent these observations. After publishing to GitHub Pages:

1. Open the live site in Chrome.
2. Press F12 → Network. Enable Preserve log and disable cache for the first test.
3. Reload the page. Select the document request and record its Request Method and Status Code.
4. Select `data.json` and record its Request Method and Status Code.
5. Record three response headers and explain each in your own words.
6. Clear/enable cache as appropriate and reload again. Record whether a 304 response appears; it may vary by browser/cache/server.
7. Write the live URL and identify its protocol, hostname, path and file name.
8. Run `nslookup <your-github-pages-hostname>` in Command Prompt and paste your actual output.
9. Explain why GitHub Pages serves a static site and how JavaScript makes the page interactive in the browser.

## Evidence to insert
- Screenshot 1: Network tab showing the page request and status.
- Screenshot 2: Network tab showing `data.json` request and status.
- Screenshot 3: Response headers.
- Screenshot 4: second-load cache result (if returned).
- Screenshot 5: `nslookup` output.

| Item | Your actual observation |
|---|---|
| Live URL | TODO |
| Page request method/status | TODO |
| `data.json` request method/status | TODO |
| Header 1 + meaning | TODO |
| Header 2 + meaning | TODO |
| Header 3 + meaning | TODO |
| Second-load cache result | TODO |
| `nslookup` result | TODO |
| Static vs dynamic explanation | TODO |
