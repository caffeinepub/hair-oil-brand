# Specification

## Summary
**Goal:** Create a secure admin dashboard with Internet Identity authentication to view and manage all customer orders.

**Planned changes:**
- Add backend query function `getAllOrders()` to retrieve all stored orders with complete details
- Implement admin authentication system using hardcoded principal ID 'gvvca-zqaaa-aaaag-akk4q-cai'
- Create `/admin` route and AdminDashboard component with Internet Identity login requirement
- Build OrdersTable component displaying all order information in sortable columns
- Add statistics summary showing total orders, revenue, BOGO usage, and remaining slots
- Implement CSV export functionality for order data
- Style admin interface to match existing Kesh Amrit aesthetic with decorative elements
- Display login instructions showing required admin principal ID

**User-visible outcome:** Admin can log in via Internet Identity at /admin route, view all customer orders in a sortable table with statistics summary, and export order data to CSV. Non-admin users see access denied message.
