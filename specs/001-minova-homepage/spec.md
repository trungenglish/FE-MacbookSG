# Feature Specification: MINOVA Homepage

**Feature branch:** `feat/nextjs-rebuild`
**Status:** Draft — ready for implementation planning
**Primary reference:** User-approved MINOVA Homepage screenshot shared on 2026-12-06.
**Design source:** `MINOVA Premium Tech Commerce` design-system document supplied by the user.

## 1. Goal
Replace the current legacy-branded Next.js homepage with the MINOVA storefront homepage. The experience should feel like a premium technology retailer while making product discovery and purchase actions easy to understand.

## 2. Target audience and jobs
Visitors should be able to:
- Understand MINOVA's product range quickly.
- Navigate to Apple laptops, Windows laptops, monitors, and accessories.
- Discover selected products and compare their essential details.
- Understand core shopping assurances and find consultation support.

## 3. Page structure
The page is composed in this order:

1. **Announcement bar**
   - Dark charcoal strip.
   - Messages for nationwide shipping threshold, official warranty, and 24/7 consultation.
   - Use concise Vietnamese copy and orange line icons.

2. **Main header**
   - MINOVA wordmark treatment.
   - Navigation: Laptop Apple, Laptop Windows, Phụ kiện, Khuyến mãi, Tin công nghệ.
   - Search field, account action, cart action with item-count badge.
   - White surface, compact height, clear active/hover/focus states.
   - Mobile navigation must remain usable with a menu/drawer pattern.

3. **Hero banner**
   - Wide premium banner with light neutral left side and orange/charcoal visual energy on the right.
   - Text: eyebrow "CÔNG NGHỆ VƯỢT TRỘI"; headline "Chọn công nghệ. Mở lối tương lai."; supporting copy about official laptops and accessories; primary CTA "Khám phá sản phẩm".
   - Laptop product imagery on the right; use a real image asset, not a CSS-drawn device.
   - Provide a responsive composition and avoid text/image overlap.
   - Carousel controls may be static indicators in the first implementation unless multiple real slides exist.

4. **Category shortcuts**
   - Four horizontally aligned cards on desktop: MacBook, Laptop Windows, Màn hình, Phụ kiện.
   - Each card includes title, short description, product/category image, and a clear navigation affordance.
   - Collapse responsively without horizontal overflow.

5. **Featured products**
   - Section title "Sản phẩm nổi bật" and "Xem tất cả sản phẩm" link.
   - Four product cards on wide desktop; fewer columns on tablet/mobile.
   - Product card information: image, optional compact badge, name, key configuration, rating/review count if supplied, current price, optional original price, stock state, add-to-cart action, favorite action.
   - Product data must be held in a typed data module.
   - If real API/product data is not yet available, use clearly identifiable demo fixtures; never imply the fixture stock, rating, or price is live.

6. **Consultation banner**
   - Dark premium banner with title "Chọn đúng laptop, cho mọi hành trình."
   - Supporting text and CTA "Khám phá ngay".
   - Use a supporting laptop/workspace image.

7. **Trust benefits**
   - Five concise benefits: Hàng chính hãng 100%, Đổi trả trong 7 ngày, Trả góp 0% lãi suất, Giao hàng nhanh chóng, Tư vấn tận tâm 24/7.
   - Treat these as brand-provided claims from the reference; confirm business policy before launch. For the implementation fixture, keep copy editable/configurable.

8. **Footer**
   - Use the existing shared footer if appropriate, but replace all legacy MacbookSG identity and content with MINOVA.
   - Include navigation/contact placeholders only where verified; do not invent address, phone, or legal details.

## 4. Design requirements
- Use the approved palette:
  - `#FF5A00` brand accent.
  - `#C2410C` accessible orange for text/high-contrast actions.
  - `#141416` charcoal.
  - `#FFFFFF` white.
  - `#F5F5F7` soft gray.
  - `#52525B` secondary text.
- Typography:
  - Plus Jakarta Sans for display/headlines.
  - Be Vietnam Pro for Vietnamese body and UI.
  - JetBrains Mono for technical specs and tabular numeric values.
- Max content width 1320px; 24px desktop gutters; 16px mobile page margins.
- Use 4px spacing base and approximately 64px section rhythm.
- Use restrained 4px–8px corner radii, hairline borders, and minimal shadows.
- Product prices, ratings, and specifications use tabular numerals.
- Follow sentence case for Vietnamese navigation and CTAs.
- Use VND formatting with dot thousand separators and trailing `₫`.

## 5. Functional requirements
- Navigation links route to existing valid routes or use intentional temporary destinations; no dead links.
- Search opens or submits a meaningful search interaction; if the search route is not implemented, use a clearly scoped placeholder interaction rather than a fake result.
- Cart and favorite controls must either update existing app state or be clearly marked as non-functional placeholders; do not show a misleading success state.
- Category and product CTAs must navigate to valid destinations.
- Mobile menu can open and close and is keyboard accessible.
- Buttons, links, and icon controls expose accessible names and visible focus states.

## 6. Responsive acceptance
- Desktop (>= 1024px): full navigation; four category cards; four featured product columns where space permits.
- Tablet (768px–1023px): compact navigation or menu treatment; category/product grids adapt without clipping.
- Mobile (<768px): compact header/menu; hero stacks or uses a controlled image crop; category cards and product cards remain readable; no horizontal page overflow; tap targets are comfortably usable.

## 7. Out of scope
- Backend/API integration or changes to FastAPI.
- Authentication implementation.
- Checkout, payment, order management, and live cart persistence.
- Live product catalog/inventory synchronization.
- Product listing/detail pages redesign.
- Admin or CMS functionality.

## 8. Acceptance criteria
- [ ] No MacbookSG branding remains in the rendered homepage or shared storefront chrome.
- [ ] The homepage contains all eight sections in the specified order.
- [ ] All sections follow the approved MINOVA tokens.
- [ ] Product/category content is separated from component markup.
- [ ] No CSS-drawn device mockup is used as the hero product image.
- [ ] No horizontal overflow at 390px, 768px, and desktop widths.
- [ ] All visible controls have valid behavior or are explicitly non-functional placeholders.
- [ ] Lint, typecheck, and production build pass; report any environment limitation honestly.
