# Forwarding the old Netlify addresses to the price list

Each folder is a complete Netlify deploy that sends every visitor to https://stayoptml.vercel.app/

| Folder | Deploy to Netlify project | Old address |
|---|---|---|
| `pricelist/` | `otpml-pricelist` | otpml-pricelist.netlify.app (old retail price list) |
| `wpda/` | `wpda-protocols` | wpda-protocols.netlify.app (old WPDA protocols page) |

- `_redirects` does the forwarding (a temporary 302, so it can be undone). Whatever follows the `#` in the old address is
  carried over by the browser, so protocol links shared from the old WPDA page (`#p=reta:1:2,tesa&n=Name`) open the same plan.
- `index.html` is only a fallback that forwards the same way.
- The wholesale catalogue (`optml-wholesale-catalogue`) and the client protocol pages are not forwarded.

**Live since 1 Dec 2026.** Both were uploaded as a zip through each project's Deploys page (the upload box takes a
folder, a zip or a single HTML file) and checked afterwards: both old addresses land on the price list, and
`wpda-protocols.netlify.app/#/guide/sites` arrives at `stayoptml.vercel.app/#/guide/sites`.

| Project | Forwarding deploy | Deploy from before (publish this to undo) |
|---|---|---|
| `wpda-protocols` | 6b0e3b3ef9e94894460a7d71 | 6a81821a79f9a6960497c635 (16 Aug 2026) |
| `otpml-pricelist` | 6b0e3b77f071b68862fe9a95 | 6ae1650ba4975d88f88580d6 |

To undo: in Netlify open the project, go to Deploys, open the deploy from before and choose Publish deploy.
To change where they point: edit `_redirects`, zip the folder's files and upload the zip on the Deploys page.
