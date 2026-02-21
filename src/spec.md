# Specification

## Summary
**Goal:** Remove pricing from product photos and implement payment app redirect flow for order completion.

**Planned changes:**
- Edit the product photo to remove the '200ml - ₹350' pricing text while preserving all other visual elements
- Update all components (AboutSection, ProductsSection, HeroSection, OrderPage) to use the edited product photo without pricing
- Add Paytm and Google Pay redirect buttons on OrderPage that open payment apps with pre-filled UPI details (keshamir@ptaxis)
- Display clear payment instructions guiding users to complete payment in their chosen app
- Add a confirmation step where users must indicate they completed the payment before order submission
- Submit order to backend only after user confirms payment completion

**User-visible outcome:** Customers will see product photos without pricing displayed, and when placing an order, they'll be redirected to Paytm or Google Pay to complete payment, then confirm they've paid before the order is finalized.
