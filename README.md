# ORVIX — Bangladesh E-commerce

**Everything You Need, One Place.**

ORVIX is a responsive storefront starter for a single-vendor online shop serving customers in Bangladesh.

## Current storefront
- Responsive homepage for mobile and desktop
- English/Bangla text toggle
- Product search and category filters
- Sample product cards with BDT prices
- Wishlist and cart-count interactions
- Deep navy and electric cyan brand styling

## Technology
- Next.js 15 (App Router)
- React 19
- TypeScript
- Lucide icons
- Cloudflare Workers via OpenNext
- Cloudflare D1 database (`orvix-db`, binding: `DB`)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Important project status
The current catalogue is demonstration data only. The cart and wishlist are browser-session UI examples, not persisted customer data. The initial D1 schema and Cloudflare Worker configuration are committed. The `/api/health/db` endpoint is available to verify the binding after deployment. Product catalogue reads/writes, customer registration/login, inventory, order management, delivery tracking, checkout, coupons, analytics and payment processing are not implemented yet.

Payment methods such as bKash, Nagad, Rocket, cards or Cash on Delivery must only be advertised as available after the relevant merchant setup, operational policies and secure integrations are completed.

## Planned build stages
1. Storefront foundation and responsive design
2. Product catalogue backed by a database
3. Customer accounts, cart and wishlist persistence
4. Checkout, shipping rules and order tracking
5. Admin dashboard and inventory/order management
6. Payment provider integration and production deployment

## Deployment
Cloudflare Workers deployment is configured through `wrangler.toml` and OpenNext. Run `npm install`, then `npm run preview` to test or `npm run deploy` to deploy. After deployment, verify `/api/health/db`. No live deployment or custom domain is configured yet.
