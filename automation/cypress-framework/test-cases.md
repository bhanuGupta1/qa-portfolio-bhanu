# Test Cases — Cypress E2E (Sauce Demo)

## Login Functionality

### TC-01: Valid login with standard user
- **Steps:** Visit login page → Enter standard_user / secret_sauce → Click Login
- **Expected:** Redirected to inventory page, URL contains `/inventory.html`, title shows "Products"

### TC-02: Locked out user cannot login
- **Steps:** Visit login page → Enter locked_out_user / secret_sauce → Click Login
- **Expected:** Error message visible: "Sorry, this user has been locked out"

### TC-03: Invalid credentials show error
- **Steps:** Visit login page → Enter invalid_user / wrong_password → Click Login
- **Expected:** Error message: "Username and password do not match any user in this service"

### TC-04: Empty username shows error
- **Steps:** Visit login page → Leave username empty → Enter password → Click Login
- **Expected:** Error message: "Username is required"

### TC-05: Empty password shows error
- **Steps:** Visit login page → Enter username → Leave password empty → Click Login
- **Expected:** Error message: "Password is required"

---

## Inventory Page

### TC-06: All 6 products displayed
- **Steps:** Login as standard user → Check inventory page
- **Expected:** Exactly 6 product items visible

### TC-07: Correct product names and prices
- **Steps:** Login as standard user → Verify each product name and price against fixture data
- **Expected:** All 6 products match expected names and prices from `products.json`

### TC-08: Logout returns to login page
- **Steps:** Login → Open burger menu → Click Logout
- **Expected:** Redirected to login page (saucedemo.com root)

---

## Shopping Cart

### TC-09: Add single item — cart badge shows 1
- **Steps:** Login → Add "Sauce Labs Backpack" to cart
- **Expected:** Cart badge shows "1"

### TC-10: Add multiple items — cart badge updates
- **Steps:** Login → Add "Sauce Labs Backpack" → Add "Sauce Labs Bike Light"
- **Expected:** Cart badge shows "2"

### TC-11: Remove item from inventory page
- **Steps:** Login → Add Backpack → Verify badge is 1 → Click Remove on Backpack
- **Expected:** Cart badge disappears (no items)

### TC-12: Cart page shows correct items and prices
- **Steps:** Login → Add Backpack ($29.99) and Onesie ($7.99) → Go to cart
