# 🚀 HealthAI Deployment Guide

## Overview
This guide will help you deploy HealthAI with:
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Backend**: Render, Railway, or Heroku

---

## 📋 Prerequisites

1. **Git** installed
2. **GitHub account**
3. **Vercel account** (for frontend)
4. **Render account** (for backend)

---

## 🔧 Step 1: Prepare for Deployment

### Initialize Git Repository

```bash
cd d:\Final_AI_predictor
git init
git add .
git commit -m "Initial commit - HealthAI Symptom Checker"
```

### Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `healthai-symptom-checker`
3. Don't initialize with README (we already have files)

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/healthai-symptom-checker.git
git branch -M main
git push -u origin main
```

---

## 🖥️ Step 2: Deploy Backend (Render)

### Option A: Using Render (Recommended)

1. **Go to Render**: https://render.com
2. **Sign up/Login** with GitHub
3. **Click "New +"** → **"Web Service"**
4. **Connect your repository**
5. **Configure the service**:
   - **Name**: `healthai-backend`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Instance Type**: Free

6. **Add Environment Variables** (if needed):
   - `PYTHON_VERSION`: `3.11.0`

7. **Click "Create Web Service"**

8. **Wait for deployment** (5-10 minutes)

9. **Copy your backend URL**: `https://healthai-backend-xxxx.onrender.com`

### Option B: Using Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Configure:
   - Root directory: `backend`
   - Start command: `gunicorn app:app`
6. Deploy and copy the URL

---

## 🌐 Step 3: Deploy Frontend (Vercel)

### Using Vercel (Recommended)

1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click "Add New..."** → **"Project"**
4. **Import your GitHub repository**
5. **Configure Project**:
   - **Framework Preset**: Other
   - **Root Directory**: `frontend`
   - **Build Command**: (leave empty)
   - **Output Directory**: `.`

6. **Click "Deploy"**

7. **Wait for deployment** (2-3 minutes)

8. **Your frontend URL**: `https://your-project.vercel.app`

### Alternative: Netlify

1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - Base directory: `frontend`
   - Build command: (leave empty)
   - Publish directory: `frontend`
5. Deploy

---

## 🔗 Step 4: Connect Frontend to Backend

1. **Update API URL in frontend**:

Edit `frontend/script.js`:

```javascript
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/predict' 
    : 'https://healthai-backend-xxxx.onrender.com/predict'; // Replace with your backend URL
```

2. **Commit and push changes**:

```bash
git add frontend/script.js
git commit -m "Update API URL for production"
git push
```

3. **Vercel will auto-deploy** the changes

---

## ✅ Step 5: Verify Deployment

### Test Backend

```bash
curl https://your-backend-url.onrender.com/health
```

Expected response: `{"status":"ok"}`

### Test Frontend

1. Visit your Vercel URL
2. Go to "Symptom Checker" page
3. Enter symptoms: "headache and fever"
4. Check if results appear

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Backend not starting
- Check Render logs
- Verify `requirements.txt` is correct
- Ensure model files are in `chatbot_model/` directory

**Problem**: CORS errors
- Backend already has CORS enabled
- Check if backend URL is correct in frontend

### Frontend Issues

**Problem**: API calls failing
- Check browser console for errors
- Verify backend URL in `script.js`
- Ensure backend is running

**Problem**: Location not working
- HTTPS is required for geolocation
- Vercel provides HTTPS by default

---

## 📊 Post-Deployment Checklist

- [ ] Backend health check works
- [ ] Frontend loads correctly
- [ ] Symptom checker returns results
- [ ] "Find Doctors" button works
- [ ] Location permission works (HTTPS only)
- [ ] Mobile responsive design works
- [ ] All pages accessible (Home, About, Contact)

---

## 🔄 Updating Your Deployment

### For Code Changes

```bash
git add .
git commit -m "Your update message"
git push
```

Both Vercel and Render will **auto-deploy** on push!

### For Backend Model Updates

1. Retrain model: `python model_training/train_model.py`
2. Commit new model files
3. Push to GitHub
4. Render will redeploy automatically

---

## 💰 Cost Breakdown

### Free Tier Limits

**Render (Backend)**:
- ✅ 750 hours/month free
- ✅ Sleeps after 15 min inactivity
- ✅ Wakes up on request (~30 seconds)

**Vercel (Frontend)**:
- ✅ Unlimited bandwidth
- ✅ 100 GB bandwidth/month
- ✅ Always active

**Total Cost**: **$0/month** for moderate usage!

---

## 🚀 Optional: Custom Domain

### Add Custom Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `healthai.yourdomain.com`)
3. Update DNS records as instructed
4. SSL certificate auto-generated

### Add Custom Domain to Render

1. Go to Settings → Custom Domain
2. Add domain
3. Update DNS CNAME record
4. SSL auto-configured

---

## 📱 Mobile App (Optional)

Convert to PWA (Progressive Web App):

1. Create `frontend/manifest.json`:
```json
{
  "name": "HealthAI",
  "short_name": "HealthAI",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#667eea",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

2. Add to `index.html`:
```html
<link rel="manifest" href="manifest.json">
```

---

## 🎉 You're Live!

Your HealthAI application is now deployed and accessible worldwide!

**Frontend**: `https://your-project.vercel.app`
**Backend**: `https://healthai-backend.onrender.com`

### Share Your Project

- Add README with live demo link
- Share on LinkedIn/Twitter
- Add to your portfolio

---

## 📞 Support

If you encounter issues:
1. Check Render/Vercel logs
2. Review browser console errors
3. Verify all URLs are correct
4. Ensure model files are committed

**Happy Deploying! 🚀**
