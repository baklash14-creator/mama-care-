# Salone Life

A small third-person 3D life game set in Sierra Leone: from Lumley Beach east through Freetown to Waterloo, with Lungi across the water.

- Make your character, do missions and daily tasks, run a business, drive an okada or poda-poda.
- Government offices, banks, markets, hawkers, police, toll gate, bridges, animals, Fourah Bay College, maternity hospital and Lungi airport.
- In-game phone, original Salone-style music, English or Krio.
- Rain season with floods and umbrella sellers; phone top-up, calls and messages to your in-game friends.
- Road accidents and ambulance, a cemetery, and elections: start a made-up party, campaign, get votes and become president.
- Church, mosque, fuel station, a house to rent, wider streets; stop a keke, taxi, okada or poda-poda and brake to get off; engine sounds; your own songs and Krio conductor recordings.
- Watch yourself ride the poda-poda, taxi and ferry while the conductor calls the stops.
- Phone: move with the round stick, drag to look around. Computer: WASD or arrow keys, Shift to run, E to interact.
- Open `login.html` (the game sends you there): make a character with a name, skin tone, shirt colour and 4 digit PIN. Characters and saves live in this browser only.
- Jobs have ranks: work shifts to go from clerk to supervisor (8 shifts) to branch manager (20 shifts), and the same for teacher and technician.
- Health: if your energy stays under 25 for 2 days you can catch a cold or malaria. Treat it in the Clinic app, or buy a mosquito net.
- Sound is made in the browser. Mute it in Phone > Settings.
- Single player. The game saves on your device.
- No build step: serve this folder, or host it on Vercel as a static site.

Places are arranged in a simple line; the layout is not a true map.
Uses three.js r149 (MIT), included as `three.min.js`.

## Towns, beaches, cars and SL Pay

- **SL Pay** billboards and bus-shelter posters are along the road, in every town and on every beach. The SL Pay app on the phone shows the poster, a link to slpay.vercel.app and a daily cashback.
- **Cars:** fast two-seaters, electric cars, SUVs, keke and poda-poda with slogans share the road. Parked cars, street lamps and zebra crossings add detail. The cars are original designs, with no brand logos.
- **Towns:** Hastings, Calaba Town, Bo and Kenema. **Beaches:** Aberdeen, River No. 2, Tokeh and Bureh, plus more at Lumley (bar, fishermen, canoes, lifeguard tower, waves).
- **Getting there:** Eastern Motor Park (Freetown), the Taxi Stand on each beach, or the Travel app. Fares are one way and long trips cost energy.

## Rides and radio

- Stand near the road and a poda-poda, keke or okada slows down. Walk up, tap the button, pick a stop and pay. The poda-poda has a conductor who calls out the stops.
- A Salone highlife tune plays on the car radio while you ride or drive. It is made in the browser and ducks the other music.
- Every character gets a one-time Le 2,000 gift.

## Street life and the motorcade
- Homeless men sit along the Freetown road. Give Le 10, then Le 50 to take them to a shelter.
- Thieves watch you when you carry money. If one snatches cash, run after him and catch him to get it back (+ Le 20).
- When you are President, your Tesla waits at State House. Get in and a motorcade of 3 police bikes and 10 cars follows. All other traffic waits until it passes.
- Kush Corner (awareness scene near the toll gate): take addicted men to rehab (Le 100) and report the dealer to police. No drugs can be bought or used.
- Cabinet: as President, appoint 8 ministers at State House (pick from 3 candidates, sack them). Skilled ones bring money or approval each day; rumoured-corrupt ones may cause scandals.
- Realism: potholes, patches, puddles after rain, litter, gutters, speed bumps, car headlights and tail lights at night or in storms, golden-hour sunlight.
- Lifelike people: woven fabric and curly hair texture, collar, belt, watch, breathing, and heads that turn to look at you.

## More street life (crowd.js)
- Many more people on the pavements: walkers (some with loads on their heads or a bag), groups chatting, and school children in uniform walking together.
- Market stalls with a striped awning and a seller: fruit, fresh fish, hot bread, airtime top-up, tailor, and pepper and onion. Walk close and the seller calls out.
- Goats, hens and dogs wander the pavements, and a few more cross the road.

## Real animals and government convoys
- **animals.js:** goats (horns, beard, patches), hens (comb, wattle, tail feathers), dogs and humped cattle replace the old box animals.
- **convoy.js:** now and then a government convoy (police outriders, the minister's car with a flag, escort cars) drives down the main road with sirens. Every vehicle on the road stops until it has gone. If you ride or drive past it you are arrested: Le 300 fine (or all your cash), your vehicle is returned and you lose 3 hours at Police Headquarters. Stop and wait and nothing happens. The President is exempt.

## Services, soldiers and fires (services.js)
- **Military Barracks** (right side, near Lungi Road): sandbag gate with sentries, watchtower, army truck, patrolling soldiers, and army training you can join.
- **Police:** Police Headquarters now has patrol cars and officers, and three **police checkpoints** with huts, cones and officers stand on the main road.
- **Fire station:** a fire engine and fire fighters. **EDSA office:** linemen and a pole with cables; you can report a fault or work as a lineman.
- **Fires:** now and then EDSA sends bad power. The lights flicker and a house catches fire. After a short wait the fire engine races out, fire fighters spray water, and you can help with buckets. Reporting a fault at EDSA stops surges for 3 days.
- **Convoys:** the President drives only his own car. Every other vehicle in the motorcade, and in government convoys, is crewed by police, soldiers and guards.

## Partners, pregnancy and birth (family.js)
- Greet a street person to make friends, then choose **Ask to be my partner**.
- At your rented house choose **Spend the night with your partner**. The screen fades (nothing is shown). A pregnancy may follow: if you are a woman you are expecting, otherwise your partner is.
- Check-ups and the birth are at the Maternity Hospital. If the due day passes the baby comes early wherever you are. Each baby gets a name and vaccine visits; earlier babies stay as your children. Some women in the crowd carry a baby on their back.

## Merged features
crowd.js (people, stalls, animals), animals.js (realistic animals), convoy.js (government convoy, arrests), crew.js (soldiers/police inside convoy cars) and family.js (partner, pregnancy, birth) now sit on top of main's barracks, fire station, EDSA, village and bigger country.
