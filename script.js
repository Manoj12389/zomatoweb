
/* ---------- Sample dataset ---------- */
const restaurants = [
    {
        id: 1, name: "Bella's Pizza", cuisine: "Italian, Pizza", rating: 4.5, time: 28, price: "₹400 for two",
        thumb: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/80/8c/2c/cooked-to-perfection.jpg?w=900&h=500&s=1",
        tags: ["delivery", "popular"], veg: false, new: false, offers: true
    },
    {
        id: 2, name: "Green Leaf Thali", cuisine: "Indian, Thali", rating: 4.7, time: 35, price: "₹250 for two",
        thumb: "https://www.shutterstock.com/image-photo/south-indian-meals-complete-food-600nw-2356710345.jpg",
        tags: ["pureveg", "popular"], veg: true, new: false, offers: false
    },
    {
        id: 3, name: "Sushi Harbor", cuisine: "Japanese, Sushi", rating: 4.3, time: 45, price: "₹1200 for two",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPEdOIjnj4iEbBSFWAEOObboEoTUja2m7H68oDMcLH4ZEf7cZmhpOmm-k&s",
        tags: ["delivery"], veg: false, new: true, offers: false
    },
    {
        id: 4, name: "Curry House", cuisine: "Indian, North Indian", rating: 4.6, time: 30, price: "₹600 for two",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2b2XAL5FZazBzGSS79oU8qX7D7AWk7Fa22Q&s",
        tags: ["offers", "delivery"], veg: false, new: false, offers: true
    },
    {
        id: 5, name: "Taco Town", cuisine: "Mexican", rating: 4.1, time: 24, price: "₹350 for two",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4-GkLgqHZZFGVMrN_Hkuy1mEOBYwmjiz0DQ&s",
        tags: ["fast"], veg: false, new: true, offers: false
    },
    {
        id: 6, name: "Veggie Delight", cuisine: "Salads, Healthy", rating: 4.4, time: 20, price: "₹300 for two",
        thumb: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=60",
        tags: ["pureveg", "fast"], veg: true, new: false, offers: false
    }
];

/* ---------- DOM refs ---------- */
const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultQuery = document.getElementById('resultQuery');
const resultsCount = document.getElementById('resultsCount');
const filterRow = document.getElementById('filterRow');
const sortSelect = document.getElementById('sortSelect');

let activeFilter = 'all';

/* ---------- Render functions ---------- */
function createCardHtml(r) {
    // small card HTML
    return `
      <article class="card" aria-labelledby="r-${r.id}">
        <div class="thumb" style="background-image:url('${r.thumb}')"></div>
        <div class="meta">
          <div style="display:flex;gap:8px;align-items:start">
            <h3 id="r-${r.id}">${r.name}</h3>
            <div class="rating" title="${r.rating} stars">${r.rating}</div>
          </div>
          <div class="sub">${r.cuisine} · ${r.price}</div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
            <div style="font-size:13px;color:var(--muted)">${r.time} mins</div>
            <div class="badges" style="margin-left:6px">
              ${r.veg ? '<div class="badge">Pure Veg</div>' : ''}
              ${r.new ? '<div class="badge">New</div>' : ''}
              ${r.offers ? '<div class="badge">OFFER</div>' : ''}
            </div>
          </div>
          <div style="margin-top:auto;display:flex;gap:8px;align-items:center">
            <button class="chip" onclick="openMenu(${r.id})">View Menu</button>
            <button class="btn" onclick="orderNow(${r.id})" style="padding:6px 10px">Order</button>
          </div>
        </div>
      </article>
      `;
}

function renderCards(list) {
    cardsContainer.innerHTML = list.map(createCardHtml).join('');
    resultsCount.textContent = list.length + " restaurants";
}

/* ---------- Filters & search ---------- */
function applyFilter(filter) {
    activeFilter = filter;
    // update UI chips
    document.querySelectorAll('#filterRow .chip').forEach(ch => {
        ch.classList.toggle('active', ch.dataset.filter === filter);
    });
    performQuery();
}

function performQuery() {
    const q = searchInput.value.trim().toLowerCase();
    // base list
    let out = restaurants.slice();

    // text search
    if (q) {
        out = out.filter(r => (r.name + " " + r.cuisine).toLowerCase().includes(q));
        resultQuery.textContent = "${q}";
    } else {
        resultQuery.textContent = activeFilter === 'all' ? 'All' : activeFilter;
    }

    // active filter rules
    if (activeFilter === 'delivery') out = out.filter(r => r.tags.includes('delivery') || r.tags.includes('fast'));
    if (activeFilter === 'rating') out = out.filter(r => r.rating >= 4.5);
    if (activeFilter === 'new') out = out.filter(r => r.new);
    if (activeFilter === 'offers') out = out.filter(r => r.offers);
    if (activeFilter === 'veg') out = out.filter(r => r.veg);

    // apply sort
    const sortBy = sortSelect.value;
    if (sortBy === 'rating') out.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'time') out.sort((a, b) => a.time - b.time);
    if (sortBy === 'popular') out.sort((a, b) => b.rating - a.rating || a.time - b.time);

    renderCards(out);
}

/* ---------- Utility / UI actions ---------- */
function applyQuick(key) {
    if (key === 'pureveg') { searchInput.value = ''; applyFilter('veg'); }
    if (key === 'fast') { searchInput.value = ''; applyFilter('delivery'); }
    if (key === 'offers') { searchInput.value = ''; applyFilter('offers'); }
}

function openMenu(id) {
    const r = restaurants.find(x => x.id === id);
    alert("Open menu for " + r.name + " (demo)");
}
function orderNow(id) {
    const r = restaurants.find(x => x.id === id);
    alert("Start order flow for " + r.name + " (demo)");
}

// event listeners
searchBtn.addEventListener('click', () => { applyFilter('all'); performQuery(); });
searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { applyFilter('all'); performQuery(); } });
filterRow.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    applyFilter(chip.dataset.filter || 'all');
});
sortSelect.addEventListener('change', performQuery);

// Location button (demo)
document.getElementById('locBtn').addEventListener('click', () => {
    alert('Location permission demo — this would use geolocation in a real app.');
});

// initial
performQuery();
