# বাজার দর (Bazar Dor)

## Description

A web app that shows today's prices of everyday essentials across markets in
Bangladesh. It includes a scrolling price ticker, daily price risers and
fallers, a full product grid, category browsing with price sorting, a
market-wise breakdown for every product, and authentication with BetterAuth.

## Features

1. **Authentication with BetterAuth** — email/password sign up and sign in,
   plus Google and GitHub social login, backed by MongoDB Atlas. Error and
   success toasts are shown for every auth action.
2. **Protected product pages** — `/productdetails/[id]` and `/profile` are only
   visible to signed-in users. Visitors are redirected to `/sign-in` with a
   toast and sent back to the page they wanted after logging in.
3. **Live price data** — a scrolling price ticker (emoji, name, price per unit
   with Bangla numerals, ▲/▼ change %), Top 6 daily risers, Top 6 daily
   fallers, and all products in a responsive 1–4 column grid.
4. **Category browsing with sorting** — category pages with a price sort
   (low to high, high to low), skeleton loading states, and a 404-style empty
   state for invalid categories. Product detail pages show min/max/average
   price and a market-wise price table.
5. **Profile management** — view account details, sign out, and update your
   name from a dedicated `/profile/update` page.

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS v4 + HeroUI
- BetterAuth with the MongoDB adapter, MongoDB Atlas
- react-toastify for notifications
- Deployed on Vercel

## Routes

- `/` — home (hero, risers, fallers, all products)
- `/productbycategory/[id]` — category products with sorting
- `/productdetails/[id]` — product details (protected)
- `/sign-in`, `/sign-up` — authentication
- `/profile`, `/profile/update` — profile and update info (protected)
