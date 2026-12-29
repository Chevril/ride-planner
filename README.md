# BBB Ride Planner

An installable web app for planning motorbike trips on an iPhone: add, reorder and remove stops on a map, see the road route with distances and riding times, avoid motorways, and save trips as itineraries.

- Known rides: pick a start point and the app lists well-known UK and Irish biking roads nearest to it (known-rides.js). Add puts the road's stops in the plan, from the nearer end.
- Map: OpenStreetMap via Leaflet. Routing: public OSRM server. Place search: Nominatim. No API keys.
- Trips are saved in the phone's browser storage. Export or import GPX, or hand a trip to Google Maps or Apple Maps.
- Install: open the GitHub Pages address in Safari, tap Share, then Add to Home Screen.
- Trips (multi-day): Send trip shares a link with every day's routes, hotels and notes. Export PDF makes a trip summary with an overview map, itinerary and a day-by-day list of waypoints (jsPDF 2.5.2, MIT, bundled in lib/).
