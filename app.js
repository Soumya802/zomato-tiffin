// ============================
// ZOMATO TIFFIN — APP.JS
// ============================

// --- Navbar scroll effect ---
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
});

// --- Mobile menu ---
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  if (nav) nav.classList.toggle('open');
}

// --- Search ---
function handleSearch() {
  const val = document.getElementById('locationInput')?.value.trim();
  if (!val) {
    showToast('Please enter your area or locality');
    return;
  }
  showToast(`🔍 Searching tiffins near "${val}"...`);
  setTimeout(() => {
    window.location.href = `vendors.html?q=${encodeURIComponent(val)}`;
  }, 1000);
}

document.addEventListener('keydown', (e) => {
  const inp = document.getElementById('locationInput');
  if (inp && e.key === 'Enter' && document.activeElement === inp) handleSearch();
});

// --- Modal system ---
const modals = {
  login: {
    title: 'Welcome back 👋',
    desc: 'Log in to manage your tiffin subscriptions.',
    fields: [
      { id: 'email', label: 'Email or Phone', type: 'text', placeholder: 'you@example.com' },
      { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••' }
    ],
    submit: 'Log In',
    switch: 'Don\'t have an account? <a onclick="openModal(\'signup\')">Sign up</a>'
  },
  signup: {
    title: 'Create your account 🎉',
    desc: 'Get daily home-cooked tiffins delivered.',
    fields: [
      { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Rohit Ghosh' },
      { id: 'email', label: 'Email', type: 'email', placeholder: 'rohit@example.com' },
      { id: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210' },
      { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••' }
    ],
    submit: 'Create Account',
    switch: 'Already have an account? <a onclick="openModal(\'login\')">Log in</a>'
  },
  contact: {
    title: 'Corporate Enquiry 🏢',
    desc: 'We\'ll set up your office tiffin plan within 24 hours.',
    fields: [
      { id: 'company', label: 'Company Name', type: 'text', placeholder: 'Infosys Ltd.' },
      { id: 'contact', label: 'Contact Person', type: 'text', placeholder: 'HR Manager' },
      { id: 'email', label: 'Work Email', type: 'email', placeholder: 'hr@company.com' },
      { id: 'count', label: 'Approx. Meals per Day', type: 'number', placeholder: '50' }
    ],
    submit: 'Submit Enquiry',
    switch: ''
  }
};

function openModal(type) {
  const m = modals[type];
  if (!m) return;
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <h3>${m.title}</h3>
    <p>${m.desc}</p>
    <form onsubmit="handleModalSubmit(event, '${type}')">
      ${m.fields.map(f => `
        <div class="form-group">
          <label for="${f.id}">${f.label}</label>
          <input id="${f.id}" type="${f.type}" placeholder="${f.placeholder}" required />
        </div>
      `).join('')}
      <button type="submit" class="btn-primary">${m.submit}</button>
    </form>
    ${m.switch ? `<div class="modal-switch">${m.switch}</div>` : ''}
  `;
  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay')?.classList.remove('active');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function handleModalSubmit(e, type) {
  e.preventDefault();
  closeModal();
  const msgs = {
    login: '✅ Logged in successfully!',
    signup: '🎉 Account created! Welcome to Zomato Tiffin.',
    contact: '📨 Enquiry sent! Our team will call you within 24 hours.'
  };
  showToast(msgs[type] || 'Done!');
}

// --- Toast notification ---
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// --- Animate on scroll ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.step-card, .plan-card, .testimonial-card, .mini-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    observer.observe(card);
  });
});

// --- NutriTiffin BMI Calculator (used in nutri.html) ---
function calculateBMI() {
  const height = parseFloat(document.getElementById('height')?.value);
  const weight = parseFloat(document.getElementById('weight')?.value);
  const goal = document.getElementById('goal')?.value;
  if (!height || !weight) { showToast('Please enter height and weight'); return; }
  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  const plans = {
    'lose-weight': ['Low Carb Plan', 'Intermittent Fasting Tiffin', 'Green Detox Thali'],
    'gain-muscle': ['High Protein Thali', 'Paneer Power Bowl', 'Egg & Dal Combo'],
    'diabetic': ['Low GI Tiffin', 'Bitter Gourd Special', 'Millets & Dal'],
    'vegan': ['Vegan Buddha Bowl', 'Tofu Stir Fry Tiffin', 'Raw Green Salad Box'],
    'healthy': ['Balanced Dal Chawal', 'Mixed Sabzi Thali', 'Fruits & Roti Pack']
  };
  const suggestions = plans[goal] || plans['healthy'];
  const resultDiv = document.getElementById('bmiResult');
  if (resultDiv) {
    resultDiv.innerHTML = `
      <div class="bmi-result-card">
        <div class="bmi-score">BMI: <strong>${bmi}</strong> <span class="bmi-cat">(${category})</span></div>
        <h4>Recommended Tiffin Plans for you:</h4>
        <div class="suggestion-list">
          ${suggestions.map(s => `<div class="suggestion-item">🍱 ${s}</div>`).join('')}
        </div>
        <button class="btn-primary" style="margin-top:20px" onclick="showToast('Opening vendor listings...')">View Vendors →</button>
      </div>
    `;
  }
}

// --- Easy Cancellation Logic (used in cancel.html) ---
function calculateRefund() {
  const hours = parseInt(document.getElementById('hoursLeft')?.value);
  let refund = 0, message = '', fate = '';
  if (hours >= 12) {
    refund = 100; message = '✅ Full refund to Zomato Wallet'; fate = 'wallet';
  } else if (hours >= 2) {
    refund = Math.round((hours / 12) * 100);
    message = `💰 ${refund}% refund to Zomato Wallet (linear refund)`; fate = 'partial';
  } else {
    refund = 0; message = '🍱 Meal listed in Last-Minute Deals or donated to NGO'; fate = 'donate';
  }
  const div = document.getElementById('refundResult');
  if (div) {
    div.innerHTML = `
      <div class="refund-card">
        <div class="refund-pct">${refund}%</div>
        <div class="refund-msg">${message}</div>
        ${fate === 'donate' ? '<div class="ngo-note">🙏 Your meal helps a family in need — Zomato Feeding India</div>' : ''}
        <button class="btn-primary" style="margin-top:20px" onclick="showToast('Meal cancellation processed!')">Confirm Cancellation</button>
      </div>
    `;
  }
}

// --- Vendor Dashboard Charts (used in vendors.html) ---
function drawRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = [12000, 15400, 18200, 14800, 21000, 24500, 19800];
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const max = Math.max(...data);
  const w = canvas.width, h = canvas.height;
  const pad = 40;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#e8e8e8'; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + (i / 4) * (h - 2 * pad);
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
    ctx.fillStyle = '#aaa'; ctx.font = '11px DM Sans';
    ctx.fillText(`₹${Math.round(max - (i / 4) * max / 1000)}K`, 2, y + 4);
  }
  const barW = (w - 2 * pad) / data.length - 8;
  data.forEach((val, i) => {
    const x = pad + i * ((w - 2 * pad) / data.length) + 4;
    const barH = (val / max) * (h - 2 * pad);
    const y = h - pad - barH;
    const grad = ctx.createLinearGradient(0, y, 0, h - pad);
    grad.addColorStop(0, '#e23744'); grad.addColorStop(1, 'rgba(226,55,68,0.2)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(x, y, barW, barH, 4); ctx.fill();
    ctx.fillStyle = '#333'; ctx.font = '11px DM Sans'; ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, h - pad + 16);
  });
}

window.addEventListener('load', drawRevenueChart);
