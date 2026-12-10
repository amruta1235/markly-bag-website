# Markly Bags

A responsive React website recreated from the three supplied Markly references. Includes all reference sections, Framer Motion reveals, a mobile menu, collection controls, product previews, a browser-saved personal edit, article dialogs, accessible modal controls, and newsletter validation.

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Vite outputs the static website to `dist/`. Navigation uses section anchors, so no React Router configuration is needed. Vercel and Netlify fallback configurations are included.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel select **Add New → Project**, then import that repository.
3. Choose **Vite**, build command `npm run build`, output directory `dist`.
4. Click **Deploy**. Vercel provides a public URL after the deployment succeeds.

## Deploy to Netlify

1. Push this folder to a Git repository and import it with **Add new project → Import an existing project**.
2. Use build command `npm run build`, publish directory `dist`.
3. Deploy. The included `netlify.toml` supplies these settings and refresh fallback.

Alternatively, build locally and upload the `dist` folder through Netlify's manual deployment interface.

## Enable real newsletter subscriptions

Set `VITE_NEWSLETTER_ENDPOINT` in your hosting environment and rebuild. The endpoint must accept a cross-origin JSON POST with `{ "email": "name@example.com" }` and return a successful HTTP status only after recording the subscription. Keep provider secrets on the server. Add server-side email validation, rate limiting and any required opt-in workflow to that endpoint. Until configured, the form explicitly reports preview mode and does not store or submit email addresses.

## Before commercial launch

This project reproduces the supplied visual design with replacement imagery. It is a presentation website, not a payment-enabled store. Products can be previewed and saved locally; checkout is not provided. Replace illustrative product descriptions, sustainability claims, business details, legal copy, and social links with approved client content. Connect the newsletter service as described above.

## Assets

Bag product shots, the material study and the newsletter lifestyle photograph are AI-generated replacements inspired by the reference. Original Figma assets were not provided. Images are served locally and optimized as JPEGs. Typography uses Google Fonts with Arial fallback.

## Verification

The production build and local HTTP response were checked. Browser-based visual and interactive QA could not run because the browser access host was unavailable. Review desktop (1440px), tablet (768px), and mobile (390px and 320px) before client approval. Check menu navigation, collection and value controls, product dialog quantity and saved edit persistence, Escape / focus trapping, journal dialogs, and newsletter validation.
