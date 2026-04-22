/**
 * Flood Awareness Information System
 * Main Application Script
 */

// ============================================================
// DATA LAYER — embedded so the app works without a server
// (mirrors data.json for file:// compatibility)
// ============================================================
const APP_DATA = {
  locations: [
    { location: "Delhi", risk: "High", zones: ["Yamuna Bank", "Mayur Vihar", "Wazirabad", "Civil Lines"], lastFlood: "2023" },
    { location: "Mumbai", risk: "High", zones: ["Kurla", "Sion", "Dharavi", "Andheri East"], lastFlood: "2024" },
    { location: "Chennai", risk: "High", zones: ["Velachery", "Tambaram", "Adyar", "Pallikaranai"], lastFlood: "2023" },
    { location: "Kolkata", risk: "High", zones: ["Howrah", "Tiljala", "Topsia", "Garden Reach"], lastFlood: "2022" },
    { location: "Hyderabad", risk: "Medium", zones: ["Musi River Banks", "Falaknuma", "Santoshnagar"], lastFlood: "2022" },
    { location: "Bengaluru", risk: "Medium", zones: ["Bellandur", "Varthur", "Koramangala", "Hebbal"], lastFlood: "2022" },
    { location: "Pune", risk: "Medium", zones: ["Mutha River Banks", "Kothrud", "Hadapsar"], lastFlood: "2021" },
    { location: "Ahmedabad", risk: "Medium", zones: ["Sabarmati Banks", "Raikhad", "Dariapur"], lastFlood: "2020" },
    { location: "Surat", risk: "High", zones: ["Tapi River Banks", "Athwa", "Varachha"], lastFlood: "2021" },
    { location: "Jaipur", risk: "Low", zones: ["Dravyavati River Zone", "Mansarovar"], lastFlood: "2019" },
    { location: "Lucknow", risk: "Medium", zones: ["Gomti River Banks", "Aliganj", "Indiranagar"], lastFlood: "2022" },
    { location: "Patna", risk: "High", zones: ["Ganga Banks", "Digha", "Mahendru", "Rajendra Nagar"], lastFlood: "2024" },
    { location: "Guwahati", risk: "High", zones: ["Brahmaputra Banks", "Dispur", "Jalukbari"], lastFlood: "2024" },
    { location: "Bhubaneswar", risk: "Medium", zones: ["Daya River Zone", "Lingaraj", "Khandagiri"], lastFlood: "2023" },
    { location: "Nagpur", risk: "Low", zones: ["Nag River Banks", "Hingna"], lastFlood: "2020" },
    { location: "Varanasi", risk: "High", zones: ["Ganga Ghats", "Sarnath", "Ramnagar"], lastFlood: "2023" },
    { location: "Kochi", risk: "High", zones: ["Vembanad Lake Zone", "Aluva", "Fort Kochi"], lastFlood: "2021" },
    { location: "Chandigarh", risk: "Low", zones: ["Sukhna Lake Zone", "Industrial Area"], lastFlood: "2018" },
    { location: "Agra", risk: "Medium", zones: ["Yamuna Banks", "Balkeshwar", "Taj Nagri"], lastFlood: "2023" },
    { location: "Indore", risk: "Low", zones: ["Khan River Banks", "Ralamandal"], lastFlood: "2021" }
  ],
  historicalEvents: [
    { year: "2024", location: "Patna & Bihar", severity: "High", description: "Ganga breach caused widespread displacement of over 1.2 million people" },
    { year: "2024", location: "Guwahati & Assam", severity: "High", description: "Brahmaputra overflow inundated 28 districts; 85 casualties reported" },
    { year: "2023", location: "Delhi", severity: "High", description: "Yamuna hit record 208.65m mark, thousands evacuated from flood plains" },
    { year: "2023", location: "Chennai", severity: "Medium", description: "Cyclone Michaung triggered heavy flooding across low-lying zones" },
    { year: "2023", location: "Varanasi", severity: "Medium", description: "Ganga submerged ghats and riverside areas; 40,000 displaced" },
    { year: "2022", location: "Bengaluru", severity: "Medium", description: "Tech hub flooded due to encroachment of lakes; ₹225 crore damage" },
    { year: "2022", location: "Kolkata", severity: "Medium", description: "Pre-monsoon waterlogging paralysed eastern and southern zones" },
    { year: "2021", location: "Uttarakhand", severity: "High", description: "Flash floods in Chamoli caused glacier burst, severe infrastructure loss" },
    { year: "2021", location: "Kochi & Kerala", severity: "High", description: "Post-monsoon flooding continued pattern from 2018 Kerala deluge" },
    { year: "2020", location: "Hyderabad", severity: "High", description: "Musi River breached banks; 70+ deaths, ₹5000 crore in losses" },
    { year: "2019", location: "Maharashtra & Karnataka", severity: "High", description: "Sangli and Kolhapur devastated; 40 lakh displaced across two states" },
    { year: "2018", location: "Kerala", severity: "High", description: "Worst floods in 100 years; 483 lives lost, 5.4 lakh evacuated" }
  ]
};

// ============================================================
// SAFETY GUIDELINES DATA
// ============================================================
const SAFETY_DATA = {
  before: [
    { icon: "📋", title: "Create an Emergency Plan", priority: "critical", text: "Plan evacuation routes and designate a meeting point for your family. Keep all members informed." },
    { icon: "🎒", title: "Prepare Emergency Kit", priority: "critical", text: "Pack water (3-day supply), food, medicines, flashlights, first aid, and important documents in a waterproof bag." },
    { icon: "📻", title: "Monitor Weather Alerts", priority: "important", text: "Keep a battery-powered radio. Follow official flood warnings from IMD and NDMA." },
    { icon: "🏠", title: "Elevate Valuables", priority: "important", text: "Move furniture, electrical appliances, and important documents to upper floors or higher shelves." },
    { icon: "🔌", title: "Know Your Utilities", priority: "important", text: "Learn how to turn off electricity, gas, and water supplies. Label switches clearly." },
    { icon: "💊", title: "Stock Medicines", priority: "advisory", text: "Maintain a 2-week supply of essential medicines and keep a list of prescription details." },
    { icon: "📱", title: "Charge All Devices", priority: "advisory", text: "Keep power banks charged. Save emergency numbers including NDRF: 0120-2309540." },
    { icon: "🐾", title: "Plan for Pets", priority: "advisory", text: "Arrange pet-friendly shelters. Prepare food and medicine for animals in your emergency kit." }
  ],
  during: [
    { icon: "🚨", title: "Evacuate Immediately", priority: "critical", text: "If ordered to evacuate, do so without delay. Do not wait to gather belongings." },
    { icon: "⚡", title: "Turn Off Electricity", priority: "critical", text: "Switch off mains supply before floodwater enters. Never touch electrical equipment in wet areas." },
    { icon: "🚗", title: "Avoid Floodwater", priority: "critical", text: "Never walk or drive through floodwater — even 15cm of moving water can knock you down." },
    { icon: "📡", title: "Stay Informed", priority: "important", text: "Listen only to official updates. Avoid spreading or believing unverified social media reports." },
    { icon: "🏔️", title: "Move to Higher Ground", priority: "important", text: "Go to the highest floor of a sturdy building. Avoid basements and underpasses." },
    { icon: "💧", title: "Use Safe Water Only", priority: "important", text: "Drink only bottled or boiled water. Floodwater is heavily contaminated and dangerous." },
    { icon: "🆘", title: "Signal for Help", priority: "advisory", text: "If trapped, use a bright cloth to signal rescuers. Call 112 and stay at a visible location." },
    { icon: "🧤", title: "Avoid Contact with Water", priority: "advisory", text: "Wear rubber boots and gloves if contact is unavoidable. Wash thoroughly afterward." }
  ],
  after: [
    { icon: "🏚️", title: "Return Only When Safe", priority: "critical", text: "Re-enter homes only after authorities declare the area safe. Beware of structural damage." },
    { icon: "🔍", title: "Inspect for Hazards", priority: "critical", text: "Check for gas leaks, damaged wiring, and structural cracks before entering any building." },
    { icon: "🦟", title: "Prevent Disease Spread", priority: "important", text: "Use mosquito nets and repellents. Diseases like dengue and cholera surge after floods." },
    { icon: "🧹", title: "Clean and Disinfect", priority: "important", text: "Clean all surfaces with disinfectant. Dispose of flood-damaged food and medicines safely." },
    { icon: "📸", title: "Document Damage", priority: "important", text: "Photograph all property damage before cleanup for insurance and disaster relief claims." },
    { icon: "🩺", title: "Seek Medical Help", priority: "advisory", text: "Get medical attention for injuries, rashes, or symptoms of waterborne illness immediately." },
    { icon: "🧠", title: "Mental Health Support", priority: "advisory", text: "Floods are traumatic. Talk to counsellors via iCall: 9152987821. Seek support for children." },
    { icon: "🔗", title: "Connect with Authorities", priority: "advisory", text: "Register at relief camps. Apply for government compensation through SDMA / District Collector's office." }
  ]
};

// ============================================================
// EMERGENCY CONTACTS DATA
// ============================================================
const CONTACTS = [
  { id: "disaster", icon: "🆘", name: "Disaster Helpline", number: "108", desc: "National Disaster Response", color: "disaster" },
  { id: "ndrf", icon: "🛡️", name: "NDRF Control Room", number: "011-24363260", desc: "National Disaster Response Force", color: "ndrf" },
  { id: "police", icon: "🚔", name: "Police", number: "100", desc: "Law enforcement & rescue support", color: "police" },
  { id: "ambulance", icon: "🚑", name: "Ambulance", number: "102", desc: "Medical emergency & first aid", color: "ambulance" },
  { id: "fire", icon: "🚒", name: "Fire Brigade", number: "101", desc: "Fire rescue & flood relief", color: "fire" },
  { id: "women", icon: "👩", name: "Women Helpline", number: "181", desc: "Safety & support for women", color: "women" }
];

// ============================================================
// STATE
// ============================================================
let activeSection = 'search';
let activeSafetyTab = 'before';
let activeFilter = 'All';

// ============================================================
// NAVIGATION
// ============================================================
function initNavigation() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.section;
      setActiveSection(target);
    });
  });
}

function setActiveSection(section) {
  activeSection = section;
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.section === section));
  document.querySelectorAll('.section').forEach(s => s.classList.toggle('active', s.id === `section-${section}`));
}

// ============================================================
// SECTION 1: SEARCH
// ============================================================
function initSearch() {
  const input = document.getElementById('searchInput');
  const btn = document.getElementById('searchBtn');
  const suggestions = document.getElementById('suggestions');

  // Search on button click
  btn.addEventListener('click', () => performSearch(input.value));

  // Search on Enter
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') performSearch(input.value);
  });

  // Autocomplete suggestions
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (query.length < 1) { suggestions.classList.remove('open'); return; }

    const matches = APP_DATA.locations.filter(l =>
      l.location.toLowerCase().startsWith(query)
    ).slice(0, 5);

    if (matches.length === 0) { suggestions.classList.remove('open'); return; }

    suggestions.innerHTML = matches.map(m => `
      <div class="suggestion-item" data-location="${m.location}">
        <span class="sug-risk-dot" style="background:${riskColor(m.risk)}"></span>
        <span>${m.location}</span>
        <span style="margin-left:auto;font-size:11px;color:var(--text-muted)">${m.risk} Risk</span>
      </div>
    `).join('');

    suggestions.classList.add('open');

    suggestions.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        input.value = item.dataset.location;
        suggestions.classList.remove('open');
        performSearch(item.dataset.location);
      });
    });
  });

  // Close suggestions on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-input-wrap')) suggestions.classList.remove('open');
  });
}

function riskColor(risk) {
  if (risk === 'High') return 'var(--risk-high)';
  if (risk === 'Medium') return 'var(--risk-medium)';
  return 'var(--risk-low)';
}

function performSearch(query) {
  query = (query || '').trim().toLowerCase();
  const resultCard = document.getElementById('resultCard');
  const noResult = document.getElementById('noResult');

  if (!query) return;

  document.getElementById('suggestions').classList.remove('open');

  const found = APP_DATA.locations.find(l => l.location.toLowerCase() === query || l.location.toLowerCase().startsWith(query));

  if (!found) {
    resultCard.classList.remove('show');
    noResult.classList.add('show');
    return;
  }

  noResult.classList.remove('show');
  renderResult(found);
  resultCard.classList.add('show');
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderResult(data) {
  const rClass = data.risk.toLowerCase();

  document.getElementById('resultLocation').textContent = data.location;
  document.getElementById('resultRiskBadge').textContent = `${data.risk} Risk`;
  document.getElementById('resultRiskBadge').className = `risk-badge ${rClass}`;
  document.getElementById('resultLastFlood').textContent = data.lastFlood;
  document.getElementById('resultRiskLevel').textContent = data.risk;
  document.getElementById('resultRiskLevel').style.color = riskColor(data.risk);

  // Zone tags
  const zoneWrap = document.getElementById('resultZones');
  zoneWrap.innerHTML = data.zones.map(z => `<span class="zone-tag">${z}</span>`).join('');

  // Risk bar
  document.getElementById('riskBarFill').className = `risk-bar-fill ${rClass}`;
}

// ============================================================
// SECTION 2: SAFETY GUIDELINES
// ============================================================
function initSafety() {
  renderSafetyContent('before');
  document.querySelectorAll('.safety-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.safety-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      renderSafetyContent(tab);
    });
  });
}

function renderSafetyContent(tab) {
  ['before', 'during', 'after'].forEach(t => {
    const el = document.getElementById(`safety-${t}`);
    el.classList.toggle('active', t === tab);
  });

  const cards = SAFETY_DATA[tab];
  const container = document.getElementById(`safety-${tab}`);
  container.innerHTML = cards.map(card => `
    <div class="safety-card">
      <div class="safety-card-icon">${card.icon}</div>
      <div class="safety-card-text">
        <span class="priority-tag ${card.priority}">${card.priority}</span>
        <h4>${card.title}</h4>
        <p>${card.text}</p>
      </div>
    </div>
  `).join('');
}

// ============================================================
// SECTION 3: EMERGENCY CONTACTS
// ============================================================
function initContacts() {
  const grid = document.getElementById('emergencyGrid');
  grid.innerHTML = CONTACTS.map(c => `
    <div class="contact-card ${c.color}">
      <div class="contact-icon">${c.icon}</div>
      <div class="contact-name">${c.name}</div>
      <a href="tel:${c.number}" class="contact-number">${c.number}</a>
      <div class="contact-desc">${c.desc}</div>
      <a href="tel:${c.number}" class="call-btn">📞 Call Now</a>
    </div>
  `).join('');
}

// ============================================================
// SECTION 4: HISTORICAL DATA
// ============================================================
function initHistory() {
  updateHistoryStats();
  renderTimeline('All');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === activeFilter);
      });
      renderTimeline(activeFilter);
    });
  });
}

function updateHistoryStats() {
  const events = APP_DATA.historicalEvents;
  const highCount = events.filter(e => e.severity === 'High').length;
  const years = [...new Set(events.map(e => e.year))].length;
  const states = [...new Set(events.map(e => e.location.split('&')[0].trim()))].length;

  document.getElementById('statEvents').textContent = events.length;
  document.getElementById('statHigh').textContent = highCount;
  document.getElementById('statYears').textContent = years;
  document.getElementById('statStates').textContent = states + '+';
}

function renderTimeline(filter) {
  const timeline = document.getElementById('timeline');
  let events = APP_DATA.historicalEvents;

  if (filter !== 'All') {
    events = events.filter(e => e.severity === filter);
  }

  if (events.length === 0) {
    timeline.innerHTML = '<p style="color:var(--text-muted);padding:20px 0">No events match the selected filter.</p>';
    return;
  }

  timeline.innerHTML = events.map(e => {
    const sClass = e.severity.toLowerCase();
    return `
      <div class="timeline-item">
        <div class="timeline-dot ${sClass}"></div>
        <div class="timeline-card">
          <div class="timeline-top">
            <div class="timeline-year ${sClass}">${e.year}</div>
            <span class="severity-pill ${sClass}">${e.severity}</span>
          </div>
          <div class="timeline-info">
            <div class="timeline-location">${e.location}</div>
            <div class="timeline-desc">${e.description}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// BOOTSTRAP
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSearch();
  initSafety();
  initContacts();
  initHistory();
  setActiveSection('search');
});
