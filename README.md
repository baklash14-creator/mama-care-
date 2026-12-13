# Mama Care

A mobile-first maternal and child health reminder prototype.

## Features
- Add and manage antenatal/postnatal clinic reminders.
- Add child vaccination reminders using dates provided by a health worker.
- Optional mother and baby profile details.
- Dashboard with next visit and upcoming vaccine counts.
- Responsive design for phones and desktops.

## Run locally
Open `index.html` in a browser, or serve this folder with a static development server.

## Important prototype limitations
- Data is stored in the current browser using `localStorage`; it is not synced to a clinic or another device.
- Reminders are displayed in the app. SMS, email, push notifications, accounts, and clinic/health-worker administration are not connected.
- The app does not calculate medical schedules or recommend care. Use dates and guidance supplied by a qualified health worker or clinic.
- This prototype is not an emergency service and does not replace professional medical advice.

## Next production steps
1. Add secure authentication and a backend database with strict access controls.
2. Add consent-based SMS/email/push delivery and delivery logs.
3. Have local maternal and child health professionals validate vaccine and antenatal schedule content.
4. Add privacy notice, data retention controls, backups, and security review before collecting real patient data.