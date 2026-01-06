# Jillimay Truck Driver Check-In System

## What This Is
A digital check-in system for truck drivers arriving at Jillimay warehouse. Replaces the paper form process.

---

## Live URLs (working now)

- **Driver Check-In Form:** https://jillimay-checkin.onrender.com
- **Manager Dashboard:** https://jillimay-checkin.onrender.com/dashboard

---

## How It Works

1. **Driver arrives** → fills out form on tablet
2. **Manager sees check-in** on dashboard instantly
3. **Manager assigns door** → clicks "Assign Door & Start"
4. **Loading completes** → manager enters operator name, clicks "Mark Complete"
5. All data is tracked with timestamps

---

## Fields Captured

**Driver fills out:**
- Date (auto)
- In Time (auto)
- Carrier
- Customer
- # of Pallets
- Destination
- Appt. Time
- Pick-up Number
- Driver Phone #

**Manager fills in:**
- Door #
- Operator (who loaded)
- Start Time (auto when door assigned)
- Out Time (auto when marked complete)

---

## Project Files

```
jillimay-checkin/
├── server.js           # The main app (backend)
├── package.json        # Dependencies
├── checkins.json       # Where check-in data is stored
├── public/
│   ├── index.html      # Driver check-in form
│   ├── dashboard.html  # Manager dashboard
│   └── styles.css      # Styling for both pages
├── Business_Case_Digital_CheckIn.docx  # Word doc for operations manager
└── PROJECT.md          # This file
```

---

## How to Make Changes

1. Edit the files locally (in this folder)
2. Run these commands to push updates:
   ```
   cd "C:\Users\OHD Arielle McCarthy\Projects\jillimay-checkin"
   git add -A
   git commit -m "Description of changes"
   git push
   ```
3. Render auto-redeploys in ~1-2 minutes
4. Refresh the browser to see changes

---

## How to Run Locally (for testing on your computer)

```
cd "C:\Users\OHD Arielle McCarthy\Projects\jillimay-checkin"
npm start
```
Then open: http://localhost:3000

---

## GitHub Repository

https://github.com/amccarthyohd-ops/jillimay-checkin

---

## Render Dashboard (hosting)

https://dashboard.render.com
- Log in to manage the deployment
- Can see logs, restart the app, or delete it

---

## To Delete When Done Testing

1. Go to https://dashboard.render.com
2. Click on jillimay-checkin service
3. Go to Settings → scroll to bottom → "Delete Web Service"
4. Optionally delete the GitHub repo too

---

## Future Ideas (not built yet)

- Driver status page (so driver can see their assigned door)
- SMS notifications when door is assigned
- Export data to CSV (already built - click "Export CSV" on dashboard)

---

## Contact

Built for David at Jillimay by Arielle.
