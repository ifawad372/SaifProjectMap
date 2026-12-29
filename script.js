/* ===================================================================
  SAIF GROUP — PESHAWAR PROJECT MAP
  Real street map (Leaflet + OpenStreetMap tiles, no API key needed)
  styled to match the dark "blueprint" look.

  TO ADD YOUR OWN PROJECT PHOTOS:
  Set the "image" field below to a path or URL, e.g.
    image: "images/saif-regency.jpg"
  Leave it as "" to keep the placeholder swatch.
   =================================================================== */

const PROJECTS = [
  {
    num: 1,
    name: "Saif Regency",
    lat: 33.999355256273184,
    lng: 71.46541162348942,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4ktSiH7UVdUpRMmJYax1fazxq9qOG-Xpudq6DKwThSQ&s=10"
  },
  {
    num: 2,
    name: "Saif Afi Tower 1",
    lat: 33.998608573675114,
    lng: 71.49238213883284,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRALH4wQfKosUHRiggqaQFr1CAXYZbi28WL58uTOTO0QA&s=10"
  },
  {
    num: 3,
    name: "Saif Mall & Residency",
    lat: 33.99746950574912,
    lng: 71.47298999657916,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShs0DzfNyRcINWH_TmY-Vb9HsqmyjagUmxIM-jwTfDYw&s=10"
  },
  {
    num: 4,
    name: "Town Residency",
    lat: 33.99552483519583,
    lng: 71.5035696064049,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs10wZAZe-bOthQCOYbURcSV4cZ0big10loZuiiS25uQ&s=10"
  },
  {
    num: 5,
    name: "Town Heights",
    lat: 33.99563296356373,
    lng: 71.50316586598683,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9lUkyapXPk51xWNFtVF6t3QYOIwSEjtgwMsB6dtZVGA&s=10"
  },
  {
    num: 6,
    name: "Saif Marina Heights",
    lat: 33.99517246104485,
    lng: 71.50663900999683,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmJnFJ86cU3h0PBRDKaS6bp-1stzJXYF6iZPr55v6M-g&s=10"
  },
  {
    num: 7,
    name: "Saif Town View Apartments",
    lat: 33.98993153551931,
    lng: 71.48958669946731,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbN2T5VuIV4mnhqBKfE9hjNjySxZ2xelVHLkD-bZgnBA&s=10"
  },
  {
    num: 8,
    name: "Saif Heights",
    lat: 34.00500642587952,
    lng: 71.50313219782348,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRirfp7veYVidNmkih3Ees6TwkoiaLaGmxPOEhiEnZwng&s=10"
  },
  {
    num: 9,
    name: "Saif Diamond Mall",
    lat: 34.00630647978507,
    lng: 71.50719369318257,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmnrWO-UDPTZ6x9Ug401f9xmNJM5Pkeu-IPdcHZ159TQ&s=10"
  },
  {
    num: 10,
    name: "Saif Glorious Mall",
    lat: 34.00755504354207,
    lng: 71.52318845232587,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw00hy2Vlt19o4sNKZge--x6YOaGuayr5-xaO6jzZ5Ew&s=10"
  },
  {
    num: 11,
    name: "Saif Sky Rise",
    lat: 33.58371602269357,
    lng: 72.8653703792862,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT305nzdSLxnpA-PMix2HRle8fkigeNVhb8_q8BbveIlw&s=10"
  },
  {
    num: 12,
    name: "Saif Star Tower",
    lat: 33.583808070558895,
    lng: 72.87310400997357,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHamqbUtsxnpezJoIOxP1alGkf2RRvDiRZzAyjoM5y8w&s=10"
  },
  {
    num: 13,
    name: "Saif Residor Nathia Gali",
    lat: 34.07161710250676,
    lng: 73.38334769280641,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9qegk9bhb_g-BQSeGW7kroWJffp5CgOTgXK5MKF5W6Q&s=10"
  },
  /*{
    num: 14,
    name: "Saif ",
    lat: 34.07161710250676,
    lng: 73.38334769280641,
    image: ""
  },
  /*{
    num: 15,
    name: "Saif Residor Nathia Gali",
    lat: 34.07161710250676,
    lng: 73.38334769280641,
    image: ""
  },*/
];

// ---- Map setup ----

const map = L.map("map", {
  zoomControl: true,
  attributionControl: true,
  dragging: true,
  inertia: true,
  tap: true,
  touchZoom: true,
  scrollWheelZoom: true
});

// Guarantee the map is never left in a locked/undraggable state — at any
// zoom level, in any direction. Also explicitly clear any bounds limit.
map.setMaxBounds(null);
map.dragging.enable();
map.touchZoom.enable();
map.doubleClickZoom.enable();
map.scrollWheelZoom.enable();
map.boxZoom.enable();
if (map.tap) map.tap.enable();

map.on("moveend zoomend flyend", () => {
  if (!map.dragging.enabled()) map.dragging.enable();
});

// Leaflet's default wheel handler only reads vertical scroll, for zoom —
// it silently ignores horizontal scroll/swipe. This adds that missing
// behavior: a horizontal trackpad swipe or mouse tilt-wheel now pans the
// map left/right, while vertical scroll still zooms as before.
// Make scrolling/swiping (any direction) pan the map, like Google Maps.
// Zooming moves to Ctrl+scroll (Cmd+scroll on Mac) so it no longer
// competes with plain up/down or left/right scrolling.
map.scrollWheelZoom.disable();

map.getContainer().addEventListener(
  "wheel",
  function (e) {
    e.preventDefault();

    if (e.ctrlKey || e.metaKey) {
      const zoomDelta = e.deltaY > 0 ? -1 : 1;

      map.setZoomAround(
        map.mouseEventToLatLng(e),
        map.getZoom() + zoomDelta
      );
    } else {
      map.panBy([e.deltaX, e.deltaY], {
        animate: false
      });
    }
  },
  { passive: false }
);

// Standard OpenStreetMap tiles — free forever, no API key, no account.
// The dark "blueprint" look is applied with a CSS filter in style.css
// (see .leaflet-tile-pane), so the underlying map data stays real and
// accurate while the colors match the brand.
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// ---- Numbered gold pin icon ----

function makeIcon(num, active) {
  return L.divIcon({
    className: "",
    html: `<div class="pin-badge${active ? " active" : ""}">${num}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14]
  });
}

// ---- Route line connecting the projects in map order ----

const routeLatLngs = PROJECTS.map((p) => [p.lat, p.lng]);
L.polyline(routeLatLngs, {
  color: "#c9a24c",
  weight: 4,
  opacity: 0.9,
  lineJoin: "round",
  dashArray: null
}).addTo(map);

// ---- Markers + popups ----

const markers = {};

PROJECTS.forEach((p) => {
  const marker = L.marker([p.lat, p.lng], { icon: makeIcon(p.num, false) }).addTo(map);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;

  const popupImage = p.image
  ? `<img class="popup-thumb" src="${p.image}" alt="${p.name}" />`
  : `<div class="popup-thumb popup-thumb-empty"></div>`;

marker.bindPopup(`
    ${popupImage}
    <div class="popup-title">${p.num}. ${p.name}</div>
    <div class="popup-geo">${p.lat.toFixed(5)}&deg; N, ${p.lng.toFixed(5)}&deg; E</div>
    <a class="popup-link" href="${directionsUrl}" target="_blank" rel="noopener">Get directions &rarr;</a>
  `);

  marker.on("click", () => selectProject(p.num));

  markers[p.num] = marker;
});

// Fit the map to show every pin on load
const bounds = L.latLngBounds(routeLatLngs);
map.fitBounds(bounds, { padding: [40, 40] });

function refreshMapSize() {
  map.invalidateSize();
}
window.addEventListener("load", refreshMapSize);
window.addEventListener("resize", refreshMapSize);
setTimeout(refreshMapSize, 300);

if (window.ResizeObserver) {
  new ResizeObserver(refreshMapSize).observe(document.getElementById("map"));
}

// ---- Side panel list ----

const listEl = document.getElementById("stopsList");

function renderList() {
  listEl.innerHTML = PROJECTS.map((p) => {
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
    const thumbStyle = p.image ? ` style="background-image:url('${p.image}')"` : "";
    return `
      <li class="stop" data-num="${p.num}">
        <div class="thumb"${thumbStyle}></div>
        <div class="stop-body">
          <div class="stop-head">
            <div class="badge">${p.num}</div>
            <div class="stop-name">${p.name}</div>
          </div>
          <div class="stop-geo">${p.lat.toFixed(5)}&deg; N, ${p.lng.toFixed(5)}&deg; E</div>
          <div class="stop-actions">
            <a class="directions-link" href="${directionsUrl}" target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
      </li>
    `;
  }).join("");

  listEl.querySelectorAll(".stop").forEach((el) => {
    el.addEventListener("click", (e) => {
      // don't hijack the "Get directions" link click
      if (e.target.closest("a")) return;
      selectProject(Number(el.dataset.num));
    });
  });
}

renderList();

// ---- Selection state: syncs map pin + list item ----

let activeNum = null;

function selectProject(num) {
  if (activeNum === num) return;

  if (activeNum !== null && markers[activeNum]) {
    markers[activeNum].setIcon(makeIcon(activeNum, false));
  }
  markers[num].setIcon(makeIcon(num, true));
  markers[num].openPopup();

  const p = PROJECTS.find((x) => x.num === num);
  map.flyTo([p.lat, p.lng], 15, { duration: 0.6 });

  listEl.querySelectorAll(".stop").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.num) === num);
  });

  activeNum = num;
}
