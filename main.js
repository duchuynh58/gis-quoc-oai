// ===== GIS Quoc Oai - Main JS =====

// Navigation between pages
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
  
  // Show target page
  const target = document.getElementById(pageId);
  if (target) target.style.display = 'block';

  // Update active nav
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (activeLink) activeLink.classList.add('active');
}

// Show/hide sidebar panels on map page
function togglePanel(panelId) {
  const allPanels = document.querySelectorAll('.sidebar-panel');
  allPanels.forEach(p => {
    if (p.id === panelId) {
      p.classList.toggle('active');
    } else {
      p.classList.remove('active');
    }
  });
}

function closePanel(panelId) {
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.remove('active');
}

// Toast notification
function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'error' ? '#e74c3c' : '#2ecc71';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== ARCGIS MAP INIT =====
let map, view;

function initMap() {
  require([
    "esri/Map",
    "esri/views/MapView",
    "esri/layers/TileLayer",
    "esri/layers/FeatureLayer",
    "esri/widgets/ScaleBar",
    "esri/widgets/Compass",
    "esri/widgets/Search",
    "esri/widgets/Measurement",
    "esri/geometry/Point",
    "esri/Graphic"
  ], function(Map, MapView, TileLayer, FeatureLayer, ScaleBar, Compass, Search, Measurement, Point, Graphic) {

    map = new Map({
      basemap: "streets-navigation-vector"
    });

    view = new MapView({
      container: "map",
      map: map,
      center: [105.6167, 20.9833], // Quoc Oai, Ha Noi
      zoom: 13,
      ui: { components: ["zoom"] }
    });

    // Scale bar
    const scaleBar = new ScaleBar({ view: view, unit: "metric" });
    view.ui.add(scaleBar, "bottom-left");

    // Compass
    const compass = new Compass({ view: view });
    view.ui.add(compass, "top-left");

    // Search
    const searchWidget = new Search({ view: view });
    view.ui.add(searchWidget, "top-right");

    view.when(function() {
      console.log("Map loaded - Xã Quốc Oai, Hà Nội");
      showToast("Bản đồ đã được tải thành công!");
    });

    // Store globally
    window.arcgisView = view;
    window.arcgisMap = map;
  });
}

// ===== MAP TOOLS =====
function zoomIn() {
  if (window.arcgisView) window.arcgisView.zoom += 1;
}
function zoomOut() {
  if (window.arcgisView) window.arcgisView.zoom -= 1;
}
function goToMyLocation() {
  if (!navigator.geolocation) { showToast("Trình duyệt không hỗ trợ định vị", "error"); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    if (window.arcgisView) {
      window.arcgisView.goTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 15 });
    }
    showToast("Đã xác định vị trí của bạn!");
  }, () => showToast("Không thể xác định vị trí", "error"));
}

// Toggle base maps
function toggleBaseMap(type) {
  if (!window.arcgisMap) return;
  if (type === 'google') {
    window.arcgisMap.basemap = 'streets-navigation-vector';
  } else {
    window.arcgisMap.basemap = 'satellite';
  }
}

// ===== CONTACT FORM =====
function submitContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const phone = document.getElementById('contact-phone').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const content = document.getElementById('contact-content').value.trim();
  
  if (!name || !phone || !email || !content) {
    showToast("Vui lòng điền đầy đủ thông tin", "error");
    return;
  }
  showToast("Góp ý của bạn đã được gửi thành công!");
  e.target.reset();
}

// ===== ADMIN LOGIN =====
function adminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('admin-email').value;
  const password = document.getElementById('admin-password').value;
  
  // Demo credentials
  if (email === 'admin@quocoai.gov.vn' && password === 'admin123') {
    showToast("Đăng nhập thành công! Đang chuyển hướng...");
    setTimeout(() => {
      window.location.href = 'admin/dashboard.html';
    }, 1500);
  } else {
    showToast("Email hoặc mật khẩu không đúng", "error");
  }
}

// ===== DOC NAV =====
function showDocSection(sectionId, navEl) {
  document.querySelectorAll('.doc-section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.doc-nav-item').forEach(n => n.classList.remove('active'));
  const section = document.getElementById(sectionId);
  if (section) section.style.display = 'block';
  if (navEl) navEl.classList.add('active');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  // Init map if on home page
  if (document.getElementById('map')) {
    // Load ArcGIS
    if (typeof require !== 'undefined') {
      initMap();
    }
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) contactForm.addEventListener('submit', submitContactForm);

  // Admin login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) loginForm.addEventListener('submit', adminLogin);
});
