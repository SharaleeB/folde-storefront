# folde — custom storefront

A custom Next.js storefront concept for folde, designed to connect to Shopify for catalog, inventory, cart and checkout.

## What's in this first build
- Responsive editorial homepage and navigation
- Brand story page
- Interactive journal configurator: cover, material, capacity, elastic, add-ons and embossing preview
- Brand design tokens and responsive styles

## Stack
- Next.js App Router + React + TypeScript
- Shopify Storefront API integration (next implementation stage)
- Vercel deployment (next setup stage)

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill Shopify credentials when ready.
4. Run `npm run dev` and open http://localhost:3000.

## Important build notes
- The configurator currently previews selections in the browser. It does not add products to a live cart or process payments yet.
- Prices are deliberately not hard-coded. Confirm supplier costs, production costs and retail pricing before configuring price rules.
- The Shopify connection should use Storefront API access for public catalog/cart operations. Admin API credentials must never be exposed in browser code.
- South African payment gateway availability and Shopify plan requirements must be confirmed in the store before launch.

## Brand direction
- Warm paper `#F8F5EF`
- Burgundy `#542334`
- Powder blue `#BFD8E8`
- Soft rose `#E9D9D7`
- Cocoa `#3B2A27`
- Editorial meets playful; understated, tactile, spacious.
