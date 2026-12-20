# Cellio Lab | celliolab.com

This directory is the entire site. No package manager, build command, database or private keys are needed.

## Preview and deploy

1. Keep a backup or commit your existing site. Extract the contents at the repository root. Keep the assets directory intact, including the DM Sans licence. Keep any unrelated verification files or repository settings. Both index.html and CNAME belong at the top level.
2. Preview by opening index.html or running `python3 -m http.server 8080` here and visiting http://localhost:8080. Links between sites target the real domains. To test the pair locally use two ports and change both URLs in settings.js in both folders. Restore the production URLs before publishing.
3. Check settings.js and products.js, and search index.html for the fallback sales address and any company details you need to change. Verify the inbox by sending a test message yourself. Confirm all catalogue entries and replace concept images with actual product photos once available. Apply the same catalogue edits in both projects. Colour numbers map to reel-N.webp. Keep each product ID stable for links and saved quotes.
4. Push each folder to its own GitHub repository. These files include a CNAME and .nojekyll for static compatibility. GitHub Pages limits prohibit hosting online businesses, ecommerce, and sites primarily facilitating commercial transactions. For commercial use connect the repositories to a suitable hosting provider such as Cloudflare Pages instead. https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
5. Cloudflare Pages via Git integration, one project per repository. Select your production branch, framework None, build command `exit 0`, output directory `.` for this root. Verify the preview URLs before switching domains. Add celliolab.com through that project's Custom domains panel and follow the DNS prompt. A CNAME file alone does not connect Cloudflare Pages. Preserve your mail records. Verify HTTPS and both sites before retiring the old deployment. https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Test

Check mobile menus, relevant links, filters, swatches, the material calculator, estimated currency conversions and quote contact details. The store saves quote items in browser storage where available. Free-text notes last for the current page only. The buyer downloads a plain text request or opens an email draft and must send it. Long requests use the file option. No server receives forms, no payment is taken and stock is not reserved. Price, tax and shipping need written confirmation. Header and footer navigation require JavaScript for dynamic links. Images include generated illustrations from the original concept and the new brand artwork.
