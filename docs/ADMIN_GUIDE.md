# Admin Guide — DADA PERFUME

## 1. Creating an Admin Account
Run from the root folder:
```bash
npm run create-admin
```
Enter your email, name, and password (minimum 6 characters). Never share your admin password publicly.

## 2. Logging In
Open `http://localhost:5173/admin` (or your production domain `/admin`) and sign in with your email and password.

## 3. Managing Orders & Enquiries
- WhatsApp clicks do **not** automatically create confirmed orders.
- Once a customer confirms via WhatsApp, go to **Orders -> Record WhatsApp Order** in `/admin` to create the order and automatically deduct stock.
- Update order statuses (`Pending confirmation` -> `Confirmed` -> `Packed` -> `Shipped` -> `Delivered`).
