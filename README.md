# CareNearby — SDG Local Impact Site

**Project title:** CareNearby – Community Health & Well-being Guide  
**Selected SDG:** SDG 3 – Good Health and Well-being  
**Study area:** Tufan Chowk Bus Stop / Banasthali, Kathmandu, Nepal  
**Technology:** HTML5, CSS3, plain JavaScript (ES6+) and JSON

## Run the website
1. Extract the ZIP file.
2. Open the `CareNearby-SDG3-Project` folder in Visual Studio Code.
3. Open `index.html` with VS Code Live Server (recommended), or use another local web server.
4. The directory is loaded from `data.json` using `fetch()`. Opening the file directly with `file://` may prevent JSON loading.

## Features included
- Semantic HTML structure and accessible navigation.
- Responsive, mobile-first CSS with Grid, Flexbox and media queries.
- Local facility cards loaded from `data.json`.
- Case-insensitive search, category filter and alphabetical sorting.
- Summary count updates when filters change.
- Favourite buttons saved in `localStorage`.
- Validated community suggestion form saved in `localStorage`.
- Event delegation for favourite buttons.
- Approximate OpenStreetMap view of the Banasthali area.
- Generated illustrative healthcare reception image (not a photograph of a real local facility).

## Important assignment requirements still needing your own evidence
This is a working starter project, but it is **not honest to claim every fieldwork/submission requirement is complete** yet:
- The assignment asks for at least **15 real records collected by you**. This starter contains 4 publicly listed facilities, not 15 student-collected records. Visit/phone/ask providers or measure the required details, record the real information, and update `data.json` and `sources.md`. Do not invent records.
- Confirm every facility's current services, address and opening details before publishing.
- Publish the site to GitHub Pages using your own account.
- Capture your own DevTools Network evidence and complete `NETWORK.md`.
- Run Lighthouse and save your actual report screenshot as `lighthouse.png`.
- Make at least 12 meaningful Git commits across at least 5 days. Do not create fake backdated commits.
- Complete `AI_LOG.md` accurately and be ready to explain the code in your viva.

## Notes
- The map shows the wider Banasthali area, not exact building entrances.
- The hero image is AI-generated and illustrative; it is not a real pharmacy or clinic photo.
- This is an educational information directory, not medical advice or an emergency service.


## Updated photos and map
Each facility card includes an illustrative healthcare photograph and its own Google Maps search link. The photographs are not claimed to be real photos of the named facilities. The area map is centered on Tufan Chowk, Banasthali.
