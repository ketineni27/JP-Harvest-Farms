# JP Harvest Farms — starter website

A responsive, single-page website for JP Harvest Farms, Mansanpally near Darur, Vikarabad, Telangana.

## Files

- `index.html` — page structure and content
- `styles.css` — layout, typography, colours and responsive styling
- `script.js` — WhatsApp link configuration and mobile navigation
- `netlify.toml` — Netlify build and security header configuration

## Before publishing

1. Open `script.js`.
2. Replace `91XXXXXXXXXX` with the farm WhatsApp number, including country code `91`, with digits only. Example format: `919876543210`.
3. Confirm the farm's exact map pin and replace the locality-level Google Maps link in `index.html` when you have it.
4. Replace the sample stock photography with your own farm photographs as they become available. Real photos of your mango orchard and family will make the site much more authentic.
5. Review product descriptions and availability statements so they accurately reflect the farm.

## Preview locally

You can double-click `index.html` to preview it in a browser. For a local development server, use any static server, or use the Live Server extension in VS Code.

## Deploy with GitHub + Netlify

1. Create a GitHub repository named `jp-harvest-farms`.
2. Upload the contents of this folder to the repository root (so `index.html` is at the root).
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select `jp-harvest-farms`.
5. Build command: leave blank.
6. Publish directory: `.` (repository root).
7. Deploy the site.

Netlify will provide a `*.netlify.app` address. Future commits to the connected production branch can trigger automatic deployments.

## Suggested next improvements

- Add the exact farm entrance pin and directions.
- Add real photographs of the orchard, produce and family.
- Add the WhatsApp number and any preferred visiting hours.
- Add a simple editable seasonal availability list.
- Add Instagram/Facebook links once the farm profiles are ready.

## Notes

This is a static informational starter site. It does not accept payments, reservations or orders. It uses externally hosted Unsplash images and Google Fonts for the initial visual draft; replace these with owned/licensed local assets before long-term commercial use if desired.
