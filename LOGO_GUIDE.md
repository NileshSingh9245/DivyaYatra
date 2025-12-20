# Logo Instructions for Divya Yatra

The application currently uses a temporary Om symbol (🕉️) as the logo. Here's how to add your custom logo:

## Option 1: Use Your Own Logo Image

1. **Prepare your logo**:

   - Format: PNG or SVG (SVG recommended for scalability)
   - Size: At least 512x512px
   - Background: Transparent
   - Design: Should reflect the devotional/spiritual theme

2. **Add the logo file**:

   ```
   public/
   └── logo.png (or logo.svg)
   ```

3. **Update the Logo component** ([components/site/logo.tsx](components/site/logo.tsx)):

   Replace the temporary div with:

   ```tsx
   <img
     src="/logo.png"
     alt="Divya Yatra Logo"
     className="w-10 h-10 object-contain"
   />
   ```

## Option 2: Design a Custom Logo

### Suggested Logo Elements:

- **Symbols**: Om (🕉️), Lotus, Temple silhouette, Mountain peaks, Prayer hands
- **Colors**: Saffron (#ff6b35), Temple Red (#c1392b), Gold (#d4af37)
- **Style**: Clean, modern yet traditional, devotional feel

### Free Design Tools:

- **Canva**: canva.com/templates (search "spiritual logo")
- **Looka**: looka.com (AI logo generator)
- **Hatchful**: hatchful.shopify.com

## Option 3: Use the Current Design

The current logo uses:

- Om symbol emoji (🕉️)
- Gradient circle background (primary to secondary)
- "Divya Yatra" text with "Sacred Journeys" tagline

This is functional and can be used as-is until you have a custom logo.

## Current Logo Location

The Logo component is used in:

- Navbar (top of every page)
- Footer (bottom of every page)

Changes to `components/site/logo.tsx` will update both locations automatically.

## Next Steps After Adding Logo

1. Test the logo on different screen sizes
2. Ensure it's visible on both light and dark backgrounds
3. Add favicon (see below)

## Adding Favicon

Create favicons and add to `public/`:

```
public/
├── favicon.ico (16x16, 32x32)
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png (180x180)
└── android-chrome-192x192.png
```

Update `app/layout.tsx` metadata:

```tsx
export const metadata: Metadata = {
  title: "Divya Yatra - Holy Pilgrimages & Tours",
  description: "...",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
```

---

**Current Status**: Temporary Om symbol logo is active and working. Replace when ready!
