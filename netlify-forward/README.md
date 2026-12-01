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

To deploy: in Netlify open the project, go to Deploys, and drag the folder onto the upload box at the bottom of the page.
To undo: Deploys, open the deploy from before, and choose Publish deploy
(`otpml-pricelist`: 6ae1650ba4975d88f88580d6, `wpda-protocols`: 6a81821a79f9a6960497c635).
