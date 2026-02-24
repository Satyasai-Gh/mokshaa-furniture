## Packages
zustand | Client-side state management for Cart and Auth
framer-motion | Page transitions and scroll-triggered animations

## Notes
- Using manual JWT authentication. Tokens are stored in Zustand (with localStorage persistence) and injected into the `Authorization: Bearer <token>` header for protected API calls.
- Price is stored in cents in the backend (integer). The frontend handles converting dollars to cents on submission and cents to dollars on display.
- Stock images from Unsplash are used for furniture placeholders.
