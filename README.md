# Cellio Lab
Static, self-contained website. No framework, dependencies, build step, or external image hosting required.

## Local preview
Open index.html, or from this folder run:
```
python -m http.server 8080
```
Browse http://localhost:8080.

## GitHub Pages hosting
1. Push the contents of this folder (including assets) to the `main` branch.
2. In repository Settings > Pages, set Source to `Deploy from a branch`, then select `main / (root)`.
3. The committed `CNAME` file configures the custom domain `celliolab.com`.
4. In your DNS provider, configure the apex domain for GitHub Pages and point `www` to `harshbhalodia.github.io` or remove `www` if it is not used.
5. The `.nojekyll` file bypasses Jekyll processing.

The site is concept content. Product images and facility scenes are AI-generated illustrations. All prices, technical claims, products, business operations and availability need verification before commercial launch. The store has browser-local demo cart and summary generation only; it does not transmit enquiry data, take payments or accept real orders. Use a proper commerce backend for real orders.

## Production links
Corporate site and store point to each other at https://celliolab.com and https://store.celliolab.com. Until both DNS settings are live, the cross-site links will not resolve to these projects.

Custom domain for this project: **celliolab.com**.
