# Next Gen Agrivoltaics – React frontend

React 18 + TypeScript + Vite build of the Next Gen Agrivoltaics website design (nine pages plus the shared header and footer), with routing, auth, and a working enquiry form.

## Run it

```bash
npm install
cp .env.example .env    # then edit as needed
npm run dev             # http://localhost:5173
npm run build           # type-check + production build to dist/
npm run preview         # serve the production build
```

## Environment

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Backend base URL, e.g. `https://api.example.com/api` |
| `VITE_USE_MOCK_API` | `true` serves auth and enquiries from an in-browser mock (development only) |
| `VITE_PROJECT_VIDEO_URL` | Video opened by the play button on Projects. The design ships no video, so the button does nothing until this is set |

API endpoints used when the mock is off: `POST /auth/login`, `POST /auth/register`, `POST /auth/logout`, `GET/PATCH /users/me`, `POST /enquiries`. Responses are JSON. Auth uses a bearer token, and a 401 clears the session.

## Routes

| Path | Page |
| --- | --- |
| `/` | Land Partnership (the design's home: logo and launch page) |
| `/about` | About Us |
| `/solar-power`, `/integrated-farming`, `/projects`, `/solutions` | Content pages |
| `/contact` | Contact + enquiry form |
| `/privacy-policy`, `/terms` | Legal |
| `/login`, `/register` | Auth (not in the design; reuse the Contact form styling) |
| `/dashboard` | Signed-in area (not in the design; uses `Sidebar`) |
| `*` | 404 |

Production hosting must serve `index.html` for unknown paths so that deep links work (SPA fallback).

## Structure

```
src/
  assets/img/         design images (index.ts exports them)
  assets/icons/       design SVG icons as React components
  components/common/  Button, Input, Modal, Loader
  components/layout/  Header, Footer, Sidebar
  components/sections/ PageHero, Tag, FeatureCard, CheckItem, IconDot, Lifecycle, SolarBenefitCards
  pages/              one folder per page; auth/, dashboard/, NotFound.tsx
  routes/AppRoutes.tsx  routes, site layout, auth guards, scroll-to-top
  services/           api.ts (fetch wrapper), authService, userService, contactService
  context/ hooks/ store/  auth context, useAuth/usePageTitle, session store
  utils/              constants, helpers, validators
  styles/             variables.css (design tokens), global.css
```

## Notes carried over from the design

- The design's footer and Contact page linked the displayed `support@agrivoltaics.com` to two other addresses. Both links now go to `support@agrivoltaics.com` (`CONTACT.emailHref` in `src/utils/constants.ts`).
- The social links are `#` placeholders (`SOCIAL_LINKS` in constants).
- On phones the header nav wraps onto several lines below the logo, as in the design.
