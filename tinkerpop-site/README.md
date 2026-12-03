# Tinkerpop Studio website

Plain HTML/CSS/JS. No build step, no monthly hosting fee, works with the Square account you already use.

## Edit content
Everything you change lives in `js/data.js` (products, workshops, gallery, contact info).
Home page contact email: edit the `mailto:` in `index.html` (or leave; the footer uses data.js).
Photos: put files in `images/products/` and `images/gallery/`, then set `image` / `src` in data.js.
About page text: `about.html` (search for TODO).

## Take payments with Square (no monthly fee)
1. Square Dashboard -> Payments -> Payment Links -> Create.
2. One link per product or workshop (set the price; add quantity if wanted).
3. Paste the `https://square.link/...` URL into `payLink` in `js/data.js`.
Until a link is added, the button says "Ask to order" and emails you instead.
Customers pay on Square's page; payment and receipt go to your existing Square account. Normal Square processing fees apply, nothing extra.

## Go live for free (Netlify, easiest)
1. netlify.com -> sign up -> "Add new site" -> "Deploy manually" -> drag this whole folder in.
2. Site settings -> Domain management -> Add custom domain: `tinkerpopstudio.com`.
3. At Wix: Domains -> your domain -> DNS records. Set what Netlify shows you (usually an A record for `@` and a CNAME for `www`). Keep the domain registered with Wix and renew it yearly; or transfer it elsewhere later.
4. Only cancel the Wix website plan after the new site loads on your domain. Confirm the domain itself stays active first.
HTTPS is free and automatic.

## Notes
- Past workshop dates hide automatically. Set `spots` to 0 to show "Full".
- Sample products/workshops/photos are placeholders. Replace them before launch.
