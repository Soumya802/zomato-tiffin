# 🍱 Zomato Tiffin – Product Demo
> Built for PMx 2025 | UDGAM 2025 | Team Stratellers | IIT (BHU) Varanasi

A multi-page web application demonstrating the product roadmap for onboarding and integrating tiffin service providers into Zomato's platform.

---

## 📁 Project Structure

```
zomato-tiffin/
├── index.html        ← Homepage (Zomato-inspired UI)
├── nutri.html        ← NutriTiffin – Personalized meal planner
├── cancel.html       ← Easy Meal Cancellation with refund calculator
├── vendors.html      ← VendorVision AI Dashboard + Chatbot
├── styles.css        ← Global styles (Zomato design system)
├── nutri.css         ← NutriTiffin page styles
├── app.js            ← All JavaScript logic
└── README.md         ← This file
```

---

## 🚀 Features Implemented

| Feature | Page | Status |
|---|---|---|
| Homepage with hero, plans, CTA | `index.html` | ✅ |
| NutriTiffin BMI Calculator | `nutri.html` | ✅ |
| Personalized diet-based meal plans | `nutri.html` | ✅ |
| Easy Meal Cancellation with refund logic | `cancel.html` | ✅ |
| VendorVision AI Chatbot | `vendors.html` | ✅ |
| Revenue chart (Canvas) | `vendors.html` | ✅ |
| Milestone Awards system | `vendors.html` | ✅ |
| Login / Signup modals | All pages | ✅ |
| Mobile responsive design | All pages | ✅ |

---

## ⚡ How to Run Locally

1. **Clone the repo:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/zomato-tiffin.git
   cd zomato-tiffin
   ```

2. **Open in browser:**
   ```bash
   # Option A: Just open index.html directly in your browser
   open index.html

   # Option B: Use a local server (recommended)
   npx serve .
   # or
   python3 -m http.server 3000
   # then visit http://localhost:3000
   ```

---

## 📤 How to Upload to GitHub

### Step 1: Create a GitHub account
Go to [github.com](https://github.com) and sign up (free).

### Step 2: Create a new repository
1. Click the **"+"** icon → **New repository**
2. Name it: `zomato-tiffin`
3. Set to **Public**
4. **Don't** initialize with README (we have our own)
5. Click **Create repository**

### Step 3: Upload your files (Easy way – no terminal needed)
1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL files from your `zomato-tiffin/` folder
3. Add a commit message: `Initial commit – Zomato Tiffin PMx 2025`
4. Click **Commit changes**

### Step 4: Enable GitHub Pages (Free hosting!)
1. Go to your repo → **Settings** → **Pages**
2. Under **Source**, select `main` branch → `/ (root)`
3. Click **Save**
4. Your site will be live at: `https://YOUR_USERNAME.github.io/zomato-tiffin/`

### Step 5 (Optional): Using Git CLI
```bash
git init
git add .
git commit -m "Initial commit - Zomato Tiffin PMx 2025"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zomato-tiffin.git
git push -u origin main
```

---

## 🎯 Product Solutions Covered

1. **Solution A – NutriTiffin**: BMI-based personalized meal plans
2. **Solution B – Easy Meal Cancellation**: Tiered refund system + NGO donation
3. **Solution C – VendorVision AI**: AI chatbot for vendor business insights
4. **Solution D – Vendor Solutions**: Hyperpure + logistics (referenced)
5. **Solution E – Cloud Kitchen**: Franchise model (referenced)

---

## 👥 Team Stratellers
- Sanidhya Mujawdiya
- Aarya Pawar
- Soumya Kumari
- Hardik Goyal

**IIT (BHU) Varanasi | PMx 2025 | UDGAM 2025**

---

## 🛠 Tech Stack
- **HTML5** – Structure
- **CSS3** – Styling with CSS variables, animations, flexbox/grid
- **Vanilla JavaScript** – BMI calculator, refund logic, AI chatbot, canvas charts
- **Google Fonts** – DM Sans + Playfair Display
- **GitHub Pages** – Free hosting
