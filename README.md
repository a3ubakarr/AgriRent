# AgriRent V3 — Agriculture Equipment Rental Marketplace

## Run the application
1. Extract the ZIP file.
2. Open the `AgriRent_V2` folder in VS Code.
3. Open `index.html` with Live Server.

## Login accounts
- User account: username `user123`, password `user123`
- Admin account: username `admin`, password `admin123`

Select the matching account type on the login screen before signing in.

## Main features
- English / Urdu (اردو) language switch in the top-right corner (also on the login screen). The choice is remembered and the layout switches to right-to-left in Urdu. Translations live in `i18n.js`.
- User marketplace with equipment search and categories.
- Rent equipment or list equipment for rent.
- Equipment listings with photos, location, rental rates and owner details.
- Booking requests, owner accept/reject actions and printable rental agreement.
- Admin dashboard with booking, revenue, commission and payment summaries.
- Admin revenue/commission bar chart and booking-status donut chart.
- Admin listing, user, complaint and payment management.
- Configurable platform commission percentage.

## Demo / prototype limitations
This is a front-end course prototype. The sample login credentials are for demonstration only and are not secure authentication. Data is stored locally in the browser and does not synchronize between different devices or users. Payment status is simulated; no real payments are collected. The printable rental agreement is a draft and is not a legally verified e-signature contract. For production use, connect a secure backend, database, authentication and payment provider.

## Advance payment, commission and KuickPay (V3.2)
- Rent form calculates the total live (days, acres or hours) and shows the **30% advance** payable now.
- Platform commission is **5% of the total rent**, deducted from the advance on behalf of both renter and owner (2.5% each side). Advance % and commission % can be changed in Admin > Platform settings.
- Flow: renter sends request -> owner accepts (approves contract) -> renter approves the contract and pays the advance to the KuickPay account -> admin verifies the payment (1.5-2 hours) -> admin finalises the contract -> commission is recognised -> owner payout is released after handover (Mark completed).
- KuickPay number per booking = company prefix + booking number. The prefix `90000` in `app.js` (`KUICKPAY`) is a DEMO value: replace it with your real KuickPay company ID.
- Demo data: pending requests, pending commissions and payments waiting for verification (admin); a contract waiting for approval and a payment under verification (user "Farmer"). Log in as owner by renaming the profile to e.g. "Ali Ahmed" to see owner requests.
- Data is stored in the browser (`agrirent_market_v4`); clear site data to reset the demo.
