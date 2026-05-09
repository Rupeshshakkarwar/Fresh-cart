# FreshCart (Expo frontend-only)

Modern grocery delivery app prototype (Blinkit/Zepto-style) with green/white UI, animations, bottom tabs, cart + checkout, order tracking, wishlist, and an in-app admin panel.

## Tech
- **Mobile**: React Native + Expo + Expo Router
- **Data**: Local mock catalog (45+ products) + local persisted stores (auth/cart/orders)

## Folder structure
- `app/` – routes (Splash, Auth, Tabs, Listing, Product, Checkout, Tracking, Admin)
- `src/` – reusable UI + stores + hooks + local catalog

## Setup (local)

### Start Expo app

```bash
cd FreshCart
npm install
npm start
```

## Demo logins
- **Admin**: `admin@freshcart.dev` / `admin123`
- **Guest**: use “Continue as Guest”
- **User**: any email / `123456`

## Features included
- Splash screen (animated logo + app name)
- Auth UI: Login, Signup, Forgot Password, Guest Login
- Home: search bar, categories slider, banner carousel, featured/offers/recommended strips
- Product listing: grid/list toggle, sorting + filter UI placeholders
- Product details: images carousel, description, nutrition, ratings/reviews UI, add-to-cart, wishlist
- Cart: qty stepper, remove, coupon UI, price summary, offline persistence
- Checkout: address selection, payment options (UPI/Card/COD), place order
- Tracking: live progress UI (Placed → Packed → Out → Delivered)
- Wishlist
- Profile: dark mode info, push UI placeholder, ML info
- Admin panel: add/delete products, users/orders/analytics panels
- Local “ML feature” placeholders in UI (easy to connect to a real ML service later)

## Deployment notes
- This is a frontend-only prototype. For a full-stack portfolio, add a backend and swap the local hooks to API calls.

