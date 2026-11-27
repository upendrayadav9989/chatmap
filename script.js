// ======================================
// CHAATMAP - MAIN JAVASCRIPT
// ======================================

const $ = (id) => document.getElementById(id);

// Sample demonstration vendor data.
// Coordinates are approximate demo locations.

let vendors = [
  {id:1,name:"Mahalaxmi Chaat Center",area:"Sindhi Colony",food:"Pani Puri",price:40,score:4.9,emoji:"🥙",lat:17.4435,lng:78.4983,water:5,covered:5,gloves:5,surroundings:4,ro:true,fssai:true,time:"4 PM - 10 PM",description:"Popular pani puri and chaat demonstration listing."},
  {id:2,name:"Ram Ki Bandi",area:"Nampally",food:"Dosa",price:60,score:4.8,emoji:"🥞",lat:17.3850,lng:78.4747,water:5,covered:4,gloves:5,surroundings:5,ro:true,fssai:true,time:"6 AM - 11 AM",description:"Famous dosa-style breakfast demonstration listing."},
  {id:3,name:"Gokul Chat",area:"Koti",food:"Chaat",price:50,score:4.7,emoji:"🥗",lat:17.3855,lng:78.4830,water:4,covered:5,gloves:5,surroundings:5,ro:true,fssai:true,time:"4 PM - 10 PM",description:"Chaat and snack demonstration listing."},
  {id:4,name:"Shah Ghouse Snacks",area:"Tolichowki",food:"Pav Bhaji",price:80,score:4.6,emoji:"🍛",lat:17.3995,lng:78.4130,water:4,covered:4,gloves:5,surroundings:5,ro:true,fssai:false,time:"5 PM - 11 PM",description:"Street-food demonstration listing."},
  {id:5,name:"Momos Point",area:"Madhapur",food:"Momos",price:70,score:4.5,emoji:"🥟",lat:17.4485,lng:78.3915,water:4,covered:5,gloves:4,surroundings:4,ro:true,fssai:false,time:"4 PM - 11 PM",description:"Momos and quick bites demonstration listing."},
  {id:6,name:"Bansilal Mirchi Bajji",area:"Abids",food:"Mirchi Bajji",price:30,score:4.4,emoji:"🌶️",lat:17.3890,lng:78.4750,water:4,covered:4,gloves:4,surroundings:5,ro:true,fssai:false,time:"4 PM - 9 PM",description:"Mirchi bajji demonstration listing."},
  {id:7,name:"Tiffin House",area:"Ameerpet",food:"Idli",price:35,score:4.6,emoji:"🍘",lat:17.4375,lng:78.4483,water:5,covered:4,gloves:5,surroundings:4,ro:true,fssai:true,time:"7 AM - 11 AM",description:"Breakfast tiffin demonstration listing."},
  {id:8,name:"Chutneys Street Corner",area:"Banjara Hills",food:"Dosa",price:90,score:4.8,emoji:"🥞",lat:17.4156,lng:78.4347,water:5,covered:5,gloves:5,surroundings:4,ro:true,fssai:true,time:"7 AM - 10 PM",description:"Dosa demonstration listing."},
  {id:9,name:"Pani Puri Junction",area:"Kukatpally",food:"Pani Puri",price:40,score:4.3,emoji:"🥙",lat:17.4933,lng:78.3990,water:4,covered:4,gloves:4,surroundings:4,ro:true,fssai:false,time:"4 PM - 10 PM",description:"Pani puri demonstration listing."},
  {id:10,name:"Royal Pav Bhaji",area:"Miyapur",food:"Pav Bhaji",price:75,score:4.5,emoji:"🍛",lat:17.4968,lng:78.3560,water:5,covered:4,gloves:4,surroundings:5,ro:true,fssai:false,time:"5 PM - 10 PM",description:"Pav bhaji demonstration listing."},
  {id:11,name:"Street Spice Chaat",area:"Dilsukhnagar",food:"Chaat",price:45,score:4.2,emoji:"🥗",lat:17.3688,lng:78.5247,water:4,covered:4,gloves:4,surroundings:4,ro:false,fssai:false,time:"4 PM - 10 PM",description:"Chaat demonstration listing."},
  {id:12,name:"Sai Tiffins",area:"Kukatpally",food:"Idli",price:30,score:4.4,emoji:"🍘",lat:17.4850,lng:78.4100,water:4,covered:5,gloves:4,surroundings:4,ro:true,fssai:false,time:"6 AM - 11 AM",description:"Idli breakfast demonstration listing."},
  {id:13,name:"Spicy Momos Hub",area:"Gachibowli",food:"Momos",price:80,score:4.6,emoji:"🥟",lat:17.4401,lng:78.3489,water:5,covered:5,gloves:4,surroundings:4,ro:true,fssai:true,time:"4 PM - 11 PM",description:"Momos demonstration listing."},
  {id:14,name:"Charminar Chaat",area:"Charminar",food:"Chaat",price:40,score:4.7,emoji:"🥗",lat:17.3616,lng:78.4747,water:5,covered:4,gloves:5,surroundings:5,ro:true,fssai:true,time:"4 PM - 11 PM",description:"Chaat demonstration listing."},
  {id:15,name:"Dosa Corner",area:"Madhapur",food:"Dosa",price:65,score:4.3,emoji:"🥞",lat:17.4520,lng:78.3850,water:4,covered:4,gloves:4,surroundings:4,ro:true,fssai:false,time:"7 AM - 10 PM",description:"Dosa demonstration listing."},
  {id:16,name:"Green Chilli Snacks",area:"Ameerpet",food:"Mirchi Bajji",price:25,score:4.1,emoji:"🌶️",lat:17.4385,lng:78.4500,water:4,covered:4,gloves:4,surroundings:4,ro:false,fssai:false,time:"4 PM - 9 PM",description:"Mirchi bajji demonstration listing."},
  {id:17,name:"Sindhi Pani Puri",area:"Sindhi Colony",food:"Pani Puri",price:35,score:4.8,emoji:"🥙",lat:17.4450,lng:78.5010,water:5,covered:5,gloves:5,surroundings:4,ro:true,fssai:true,time:"4 PM - 10 PM",description:"Pani puri demonstration listing."},
  {id:18,name:"Old City Tiffins",area:"Charminar",food:"Idli",price:30,score:4.2,emoji:"🍘",lat:17.3600,lng:78.4780,water:4,covered:4,gloves:4,surroundings:4,ro:true,fssai:false,time:"7 AM - 11 AM",description:"Idli demonstration listing."},
  {id:19,name:"Food Street Bites",area:"Gachibowli",food:"Pav Bhaji",price:85,score:4.5,emoji:"🍛",lat:17.4430,lng:78.3500,water:5,covered:4,gloves:5,surroundings:4,ro:true,fssai:false,time:"5 PM - 11 PM",description:"Pav bhaji demonstration listing."},
  {id:20,name:"Madhapur Chat House",area:"Madhapur",food:"Chaat",price:55,score:4.4,emoji:"🥗",lat:17.4500,lng:78.3920,water:4,covered:4,gloves:5,surroundings:4,ro:true,fssai:false,time:"4 PM - 10 PM",description:"Chaat demonstration listing."}
];

// ======================================
// STORAGE AND REVIEWS
// ======================================

const STORAGE_KEY = "chaatmap_reviews_v2";

let reviews = [];

try {
  reviews = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  if (!Array.isArray(reviews)) reviews = [];
  reviews = reviews.filter(review =>
    review && Number.isInteger(Number(review.vendorId)) &&
    [review.water, review.covered, review.gloves, review.surroundings]
      .every(value => Number.isFinite(Number(value)) && Number(value) >= 1 && Number(value) <= 5)
  );
} catch (error) {
  reviews = [];
}

let API_ONLINE = false;
let map = null;
let markers = [];
let mapTileError = false;

const trails = [
  {
    title:"Sindhi Colony Chaat Trail",
    area:"Sindhi Colony",
    emoji:"🥙",
    description:"Discover pani puri and local chaat flavours.",
    ids:[1,17]
  },
  {
    title:"Madhapur Food Trail",
    area:"Madhapur",
    emoji:"🥞",
    description:"Enjoy dosa, momos and delicious snacks.",
    ids:[5,15,20]
  },
  {
    title:"Charminar Street Food Trail",
    area:"Charminar",
    emoji:"🍘",
    description:"Explore traditional street-food flavours.",
    ids:[14,18]
  },
  {
    title:"Ameerpet Snack Trail",
    area:"Ameerpet",
    emoji:"🌶️",
    description:"Try breakfast favourites and evening snacks.",
    ids:[7,16]
  }
];

// ======================================
// HYGIENE SCORE
// ======================================

// Rebuild vendor averages from saved reviews whenever the page is opened.
// The original vendor scores act as one sample observation; saved reviews are added on top.
function applySavedReviews() {
  vendors.forEach(v => {
    const saved = reviews.filter(review => Number(review.vendorId) === v.id);
    if (!saved.length) return;
    const count = saved.length + 1;
    ["water", "covered", "gloves", "surroundings"].forEach(key => {
      const total = saved.reduce((sum, review) => sum + Number(review[key]), Number(v[key]));
      v[key] = total / count;
    });
    v.communityCount = count;
  });
}

function hygieneScore(v) {
  const result =
    (v.water * 0.40) +
    (v.covered * 0.25) +
    (v.gloves * 0.20) +
    (v.surroundings * 0.15);

  return result.toFixed(1);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ======================================
// MAP INITIALIZATION
// ======================================

function initMap() {
  const fallback = $("mapFallback");

  if (typeof L === "undefined") {
    $("map").classList.add("hidden");
    fallback.classList.remove("hidden");
    return;
  }

  try {
    map = L.map("map").setView([17.4065, 78.4772], 12);

    const tileLayer = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
      }
    );

    tileLayer.on("tileerror", () => {
      mapTileError = true;
      showToast("Some map tiles could not load. Check your internet.");
    });

    tileLayer.addTo(map);

    map.on("popupopen", event => {
      const button = event.popup.getElement()
        .querySelector("[data-vendor-id]");

      if (button) {
        button.addEventListener("click", () => {
          openVendor(Number(button.dataset.vendorId));
        });
      }
    });

    updateMarkers(vendors);

  } catch (error) {
    console.error("Map initialization failed:", error);
    map = null;
    $("map").classList.add("hidden");
    fallback.classList.remove("hidden");
  }
}

// ======================================
// MAP MARKERS
// ======================================

function updateMarkers(items) {
  if (!map) {
    showMapLinks(items);
    return;
  }

  markers.forEach(marker => map.removeLayer(marker));
  markers = [];

  items.forEach(v => {
    const marker = L.marker([v.lat, v.lng]).addTo(map);

    marker.bindPopup(`
      <div class="map-popup">
        <b>${escapeHTML(v.name)}</b>
        <p>${escapeHTML(v.area)} · ${escapeHTML(v.food)}</p>
        <p>₹${v.price} onwards · ★ ${hygieneScore(v)}</p>
        <button type="button"
          class="primary-btn"
          data-vendor-id="${v.id}">
          View Details
        </button>
      </div>
    `);

    markers.push(marker);
  });

  if (items.length > 0) {
    const bounds = L.latLngBounds(
      items.map(v => [v.lat, v.lng])
    );

    map.fitBounds(bounds, {
      padding: [25, 25],
      maxZoom: 14
    });
  } else {
    map.setView([17.4065, 78.4772], 12);
  }

  setTimeout(() => {
    if (map) map.invalidateSize();
  }, 150);
}

function showMapLinks(items) {
  const fallback = $("mapFallback");
  const links = $("mapLinks");

  fallback.classList.remove("hidden");

  links.innerHTML = items.map(v => `
    <a target="_blank" rel="noopener"
      href="https://www.openstreetmap.org/?mlat=${v.lat}&mlon=${v.lng}#map=17/${v.lat}/${v.lng}">
      📍 ${escapeHTML(v.name)} - ${escapeHTML(v.area)}
    </a>
  `).join("");
}

// ======================================
// FILTERS AND SEARCH
// ======================================

function populateAreas() {
  const areas = [...new Set(vendors.map(v => v.area))].sort();

  $("areaFilter").innerHTML =
    '<option value="">All neighbourhoods</option>' +
    areas.map(area =>
      `<option value="${escapeHTML(area)}">${escapeHTML(area)}</option>`
    ).join("");
}

function getFilteredVendors() {
  const query = $("searchInput").value.trim().toLowerCase();
  const area = $("areaFilter").value;
  const food = $("foodFilter").value;
  const sort = $("sortFilter").value;

  let list = vendors.filter(v => {
    const matchesSearch =
      !query ||
      `${v.name} ${v.area} ${v.food}`.toLowerCase().includes(query);

    const matchesArea = !area || v.area === area;
    const matchesFood = !food || v.food === food;

    return matchesSearch && matchesArea && matchesFood;
  });

  if (sort === "price") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list.sort((a, b) => hygieneScore(b) - hygieneScore(a));
  }

  return list;
}

// ======================================
// RENDER VENDORS
// ======================================

function renderVendors() {
  const list = getFilteredVendors();

  $("vendorList").innerHTML = list.map(v => `
    <article class="vendor-card" data-id="${v.id}">
      <div class="food-emoji">${v.emoji}</div>

      <div class="vendor-info">
        <h4>${escapeHTML(v.name)}</h4>
        <p>${escapeHTML(v.area)} · ${escapeHTML(v.food)}</p>

        <div class="tag-row">
          <span class="tag">
            ${v.ro ? "✓ RO water listed" : "Water not confirmed"}
          </span>

          <span class="tag">
            ${v.fssai ? "✓ FSSAI listed" : "FSSAI not verified"}
          </span>
        </div>
      </div>

      <div class="vendor-score">
        <div class="score">★ ${hygieneScore(v)}<small>/5</small></div>
        <span class="price">From ₹${v.price}</span>
      </div>
    </article>
  `).join("");

  $("resultCount").textContent = `${list.length} places`;

  $("emptyState").classList.toggle("hidden", list.length !== 0);

  $("vendorCount").textContent = vendors.length;
  $("reviewCount").textContent = reviews.length;
  $("neighborhoodCount").textContent = new Set(vendors.map(v => v.area)).size;

  updateMarkers(list);
}

// ======================================
// VENDOR DETAILS
// ======================================

function openVendor(id) {
  const v = vendors.find(item => item.id === id);
  if (!v) return;

  const vendorReviews = reviews.filter(r => r.vendorId === id);

  const factors = [
    ["Clean / RO Water", v.water, 40],
    ["Covered Food Display", v.covered, 25],
    ["Glove / Headgear Usage", v.gloves, 20],
    ["Surroundings Cleanliness", v.surroundings, 15]
  ];

  $("modalContent").innerHTML = `
    <div class="modal-vendor-top">
      <div class="food-emoji">${v.emoji}</div>

      <div>
        <p class="eyebrow">${escapeHTML(v.area)} · ${escapeHTML(v.food)}</p>
        <h2>${escapeHTML(v.name)}</h2>
        <p class="muted">₹${v.price} onwards · ${escapeHTML(v.time)}</p>
      </div>

      <div class="big-score">
        ★ ${hygieneScore(v)}
        <small>HYGIENE INDEX</small>
      </div>
    </div>

    <p class="modal-description">${escapeHTML(v.description)}</p>

    <div class="tag-row">
      <span class="tag">${v.ro ? "✓ RO water listed" : "Water not confirmed"}</span>
      <span class="tag">${v.fssai ? "✓ FSSAI listed" : "FSSAI not verified"}</span>
    </div>

    <div class="hygiene-breakdown">
      <h4>Hygiene Score Breakdown</h4>

      ${factors.map(([name, value, weight]) => `
        <div class="factor">
          <span>${name} (${weight}%)</span>
          <b>${Number(value).toFixed(1)}/5</b>
          <div class="factor-bar">
            <i style="width:${value * 20}%"></i>
          </div>
        </div>
      `).join("")}
    </div>

    <div class="modal-section-title">
      Community Observations (${vendorReviews.length})
    </div>

    ${vendorReviews.length
      ? vendorReviews.map(r => `
          <p class="modal-description">
            ★ ${r.score}/5 — ${escapeHTML(r.comment || "Hygiene review submitted.")}
          </p>
        `).join("")
      : `<p class="modal-description">No reviews yet. Be the first to review this vendor.</p>`
    }

    <div class="modal-actions">
      <button class="primary-btn" id="rateVendorBtn">
        + Add Hygiene Review
      </button>
      <button class="secondary-btn" id="closeVendorBtn">
        Close
      </button>
    </div>
  `;

  $("vendorModal").classList.remove("hidden");

  $("rateVendorBtn").onclick = () => {
    closeModals();
    openReview(id);
  };

  $("closeVendorBtn").onclick = closeModals;
}

// ======================================
// REVIEW SYSTEM
// ======================================

function openReview(id) {
  $("reviewForm").reset();
  $("reviewVendorId").value = id;
  $("reviewModal").classList.remove("hidden");
}

$("reviewForm").addEventListener("submit", async event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);
  const id = Number($("reviewVendorId").value);
  const vendor = vendors.find(v => v.id === id);

  if (!vendor) return;

  const entry = {
    vendorId: id,
    water: Number(form.get("water")),
    covered: Number(form.get("covered")),
    gloves: Number(form.get("gloves")),
    surroundings: Number(form.get("surroundings")),
    comment: String(form.get("comment") || "").trim(),
    date: new Date().toISOString()
  };

  entry.score = (
    entry.water * 0.40 +
    entry.covered * 0.25 +
    entry.gloves * 0.20 +
    entry.surroundings * 0.15
  ).toFixed(1);

  if (API_ONLINE) {
    try {
      const response = await fetch("/api/reviews", {method:"POST", headers:{"Content-Type":"application/json"}, credentials:"same-origin", body:JSON.stringify(entry)});
      const result = await response.json();
      if (!response.ok) { showToast(result.error || "Please sign in before reviewing."); return; }
      const [updatedReviews, updatedVendors] = await Promise.all([
        fetch("/api/reviews", {credentials:"same-origin"}),
        fetch("/api/vendors", {credentials:"same-origin"})
      ]);
      reviews = await updatedReviews.json();
      vendors = await updatedVendors.json();
    } catch (error) { showToast("Could not reach the server. Please try again."); return; }
  } else {
    reviews.push(entry);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews)); }
    catch (error) { reviews.pop(); showToast("Could not save review. Browser storage may be full."); return; }
  }

  if (!API_ONLINE) {
    const oldCount = vendor.communityCount || 1;
    vendor.water = (vendor.water * oldCount + entry.water) / (oldCount + 1);
    vendor.covered = (vendor.covered * oldCount + entry.covered) / (oldCount + 1);
    vendor.gloves = (vendor.gloves * oldCount + entry.gloves) / (oldCount + 1);
    vendor.surroundings = (vendor.surroundings * oldCount + entry.surroundings) / (oldCount + 1);
    vendor.communityCount = oldCount + 1;
  }

  closeModals();
  renderVendors();
  showToast("Your review has been submitted!");

});

// ======================================
// FOOD TRAILS
// ======================================

function renderTrails() {
  $("trailCards").innerHTML = trails.map(trail => {
    const stops = trail.ids
      .map(id => vendors.find(v => v.id === id))
      .filter(Boolean);

    return `
      <article class="trail-card">
        <div class="trail-emoji">${trail.emoji}</div>

        <p class="eyebrow">
          ${escapeHTML(trail.area.toUpperCase())} · ${stops.length} STOPS
        </p>

        <h3>${escapeHTML(trail.title)}</h3>

        <p>${escapeHTML(trail.description)}</p>

        <div class="trail-stops">
          ${stops.map((v, i) =>
            `${i + 1}. ${escapeHTML(v.name)} · ★ ${hygieneScore(v)}`
          ).join("<br>")}
        </div>

        <button class="primary-btn" data-trail-area="${escapeHTML(trail.area)}">
          View Trail Vendors →
        </button>
      </article>
    `;
  }).join("");
}

// ======================================
// COMMUNITY REVIEWS
// ======================================

function renderCommunity() {
  const list = [...reviews].reverse();

  if (!list.length) {
    $("communityReviews").innerHTML = `
      <div class="empty-state">
        No reviews yet. Visit a vendor and submit your first review.
      </div>
    `;
    return;
  }

  $("communityReviews").innerHTML = list.map(review => {
    const vendor = vendors.find(v => v.id === review.vendorId);

    return `
      <article class="community-item">
        <div>
          <b>${escapeHTML(vendor ? vendor.name : "Street Vendor")}</b>
          <p>${escapeHTML(review.comment || "Hygiene review submitted.")}</p>
          <small>${new Date(review.date).toLocaleString()}</small>
        </div>

        <div class="community-rating">
          ★ ${review.score}/5
        </div>
      </article>
    `;
  }).join("");
}

// ======================================
// TAB NAVIGATION - IMPORTANT
// ======================================

function showView(viewName) {
  const allowedViews = ["discover", "trails", "reviews"];

  if (!allowedViews.includes(viewName)) return;

  document.querySelectorAll(".view").forEach(view => {
    view.classList.add("hidden");
  });

  const selectedView = $(viewName + "View");

  if (selectedView) {
    selectedView.classList.remove("hidden");
  }

  document.querySelectorAll(".nav-item[data-view]").forEach(button => {
    const active = button.dataset.view === viewName;

    button.classList.toggle("active", active);

    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  if (viewName === "discover") {
    renderVendors();

    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 250);
  }

  if (viewName === "trails") {
    renderTrails();
  }

  if (viewName === "reviews") {
    renderCommunity();
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Event delegation makes sidebar tabs work reliably.
document.addEventListener("click", event => {
  const tab = event.target.closest("[data-view]");

  if (tab) {
    event.preventDefault();
    showView(tab.dataset.view);
    return;
  }

  const vendorCard = event.target.closest(".vendor-card");

  if (vendorCard) {
    openVendor(Number(vendorCard.dataset.id));
    return;
  }

  const trailButton = event.target.closest("[data-trail-area]");

  if (trailButton) {
    showView("discover");
    $("areaFilter").value = trailButton.dataset.trailArea;
    renderVendors();
  }
});

// ======================================
// SEARCH AND FILTER EVENTS
// ======================================

$("searchBtn").addEventListener("click", renderVendors);

$("searchInput").addEventListener("input", renderVendors);

$("areaFilter").addEventListener("change", renderVendors);

$("foodFilter").addEventListener("change", renderVendors);

$("sortFilter").addEventListener("change", renderVendors);

$("resetFilters").addEventListener("click", () => {
  $("searchInput").value = "";
  $("areaFilter").value = "";
  $("foodFilter").value = "";
  $("sortFilter").value = "score";

  renderVendors();
});

$("openTrails").addEventListener("click", () => {
  showView("trails");
});

// ======================================
// MODAL CONTROLS
// ======================================

function closeModals() {
  $("vendorModal").classList.add("hidden");
  $("reviewModal").classList.add("hidden");
}

document.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close")) {
    closeModals();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModals();
  }
});

// ======================================
// TOAST MESSAGE
// ======================================

let toastTimer;

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ======================================
// START APPLICATION
// ======================================

async function connectBackend() {
  try {
    const [vendorResponse, reviewResponse] = await Promise.all([fetch("/api/vendors"), fetch("/api/reviews")]);
    if (!vendorResponse.ok || !reviewResponse.ok) throw new Error("API unavailable");
    const remoteVendors = await vendorResponse.json();
    if (Array.isArray(remoteVendors) && remoteVendors.length) vendors = remoteVendors;
    reviews = await reviewResponse.json();
    API_ONLINE = true;
  } catch (error) {
    API_ONLINE = false;
    applySavedReviews();
    console.info("Using offline demonstration data; start app.py for database features.", error);
  }
  populateAreas(); initMap(); renderVendors(); renderTrails(); renderCommunity();
}
connectBackend();