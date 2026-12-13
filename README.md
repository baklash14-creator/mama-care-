# Salone Life

A small third-person 3D life game set on a Freetown-style street. Jobs, courses, okada rides, football at Lumley Beach, and an in-game phone with 21 working apps.

- Phone: move with the round stick, drag to look around. Computer: WASD or arrow keys, Shift to run, E to interact.
- Open `login.html` (the game sends you there): make a character with a name, skin tone, shirt colour and 4 digit PIN. Characters and saves live in this browser only.
- Jobs have ranks: work shifts to go from clerk to supervisor (8 shifts) to branch manager (20 shifts), and the same for teacher and technician.
- Health: if your energy stays under 25 for 2 days you can catch a cold or malaria. Treat it in the Clinic app, or buy a mosquito net.
- Sound is made in the browser. Mute it in Phone > Settings.
- Single player. The game saves on your device.
- No build step: serve this folder, or host it on Vercel as a static site.

Uses three.js r149 (MIT), included as `three.min.js`.
