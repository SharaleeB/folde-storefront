# folde storefront — implementation plan

## Phase 1 — Brand storefront (included in this scaffold)
- [x] Responsive home page
- [x] Story page
- [x] Custom journal builder UI and preview
- [x] Design system and mobile layout

## Phase 2 — Product model and Shopify connection
- [ ] Confirm cover SKUs, material families, notebook capacities, inserts and add-on SKUs
- [ ] Confirm price rules and whether customisations are independent products, variants or line-item properties
- [ ] Create Shopify Storefront API token and server-side environment configuration
- [ ] Fetch Shopify catalog / collections
- [ ] Add selected configuration as cart line item attributes or configured bundle model

## Phase 3 — Commerce
- [ ] Connect Shopify cart and checkout URL
- [ ] Validate the customer's build against available options and stock
- [ ] Configure South African payment provider in Shopify and test sandbox transactions
- [ ] Configure shipping, tax, policies, email notifications and returns

## Phase 4 — Launch
- [ ] Accessibility, performance and browser testing
- [ ] Mobile checkout testing
- [ ] Connect GitHub repository and Vercel project
- [ ] Add production domain and analytics
- [ ] Remove demo messaging and enable live ordering only after end-to-end tests
