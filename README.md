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

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Important project status
The current catalogue is demonstration data only. The cart and wishlist are browser-session UI examples, not persisted customer data. Customer registration/login, database, inventory, product administration, order management, delivery tracking, real checkout, coupons, analytics and payment processing are not implemented yet.

Payment methods such as bKash, Nagad, Rocket, cards or Cash on Delivery must only be advertised as available after the relevant merchant setup, operational policies and secure integrations are completed.

## Planned build stages
1. Storefront foundation and responsive design
2. Product catalogue backed by a database
3. Customer accounts, cart and wishlist persistence
4. Checkout, shipping rules and order tracking
5. Admin dashboard and inventory/order management
6. Payment provider integration and production deployment

## Deployment
Cloudflare hosting and the free `workers.dev` address will be configured after the application build is ready. No live deployment or custom domain is configured yet.
