# BBB Ride Planner

An installable web app for planning motorbike trips on an iPhone: add, reorder and remove stops on a map, see the road route with distances and riding times, avoid motorways, and save trips as itineraries.

- Known rides: pick a start point and the app lists well-known biking roads nearest to it, or by area: the UK and Ireland, Picos de Europa, Pyrenees, Alps, Dolomites and more (known-rides.js). Add puts the road's stops in the plan, from the nearer end.
- Map: OpenStreetMap via Leaflet. Routing: public OSRM server. Place search: Nominatim. No API keys.
- Trips are saved in the phone's browser storage. Export or import GPX, or hand a trip to Google Maps or Apple Maps.
- Install: open the GitHub Pages address in Safari, tap Share, then Add to Home Screen.
- Trips (multi-day): Send trip shares a link with every day's routes, hotels and notes. Export PDF makes a trip summary with an overview map, itinerary and a day-by-day list of waypoints (jsPDF 2.5.2, MIT, bundled in lib/).
- Offline: the app, saved routes and trips open with no signal, and map areas you have looked at are kept on the phone (no bulk downloads, per the OpenStreetMap tile policy). Routing, search and fuel search need a signal. For turn-by-turn with no signal, download the area in Google Maps and open each route's Google Maps link before you lose signal.
- Google Maps links take 9 stops between start and finish, so longer routes are split into parts that each start where the last ended. The trip PDF carries these links too.
- GPX: export one route, one day or a whole trip. Each route is written as a route (stops) and a track (exact road line), for Garmin, TomTom, Calimoto and similar.
- Fuel: set your tank range under Fuel stops. Fill-ups are planned before 80% of it, and any stretch between fuel stops longer than the range is flagged in the stop list, the trip view and the PDF.
