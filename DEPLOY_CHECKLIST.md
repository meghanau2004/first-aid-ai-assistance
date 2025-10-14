# ✅ Deployment Checklist

## Pre-Deployment

- [x] Model trained successfully (97% accuracy)
- [x] Backend requirements.txt updated
- [x] Procfile created for backend
- [x] Frontend API URL configured
- [x] .gitignore file created
- [x] All files committed

## Step-by-Step Deployment

### 1️⃣ Initialize Git & Push to GitHub

```bash
cd d:\Final_AI_predictor
git init
git add .
git commit -m "Initial commit - HealthAI Symptom Checker"
```

Create GitHub repo: https://github.com/new

```bash
git remote add origin https://github.com/YOUR_USERNAME/healthai-symptom-checker.git
git branch -M main
git push -u origin main
```

- [ ] Git repository initialized
- [ ] Pushed to GitHub

### 2️⃣ Deploy Backend (Render)

1. Go to https://render.com
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - Name: `healthai-backend`
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
   - Instance Type: Free

- [ ] Backend deployed on Render
- [ ] Backend URL copied: `_______________________________`

### 3️⃣ Deploy Frontend (Vercel)

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Configure:
   - Root Directory: `frontend`
   - Framework: Other
   - Build Command: (leave empty)

- [ ] Frontend deployed on Vercel
- [ ] Frontend URL copied: `_______________________________`

### 4️⃣ Connect Frontend to Backend

Edit `frontend/script.js`:

```javascript
const API_URL = 'https://YOUR-BACKEND-URL.onrender.com/predict';
```

```bash
git add frontend/script.js
git commit -m "Update API URL for production"
git push
```

- [ ] API URL updated
- [ ] Changes pushed to GitHub
- [ ] Vercel auto-deployed

### 5️⃣ Test Deployment

**Backend Health Check**:
```bash
curl https://YOUR-BACKEND-URL.onrender.com/health
```

**Frontend Test**:
1. Visit your Vercel URL
2. Navigate to Symptom Checker
3. Enter: "headache and fever"
4. Verify results appear

- [ ] Backend health check passes
- [ ] Frontend loads correctly
- [ ] Symptom checker works
- [ ] Results display properly
- [ ] Find Doctors button works
- [ ] Location permission works (HTTPS)

## Post-Deployment

### Update README

- [ ] Add live demo links
- [ ] Add screenshots
- [ ] Update author information

### Share Your Project

- [ ] Add to portfolio
- [ ] Share on LinkedIn
- [ ] Share on Twitter
- [ ] Add to resume

## URLs

**Live Application**:
- Frontend: `_______________________________`
- Backend: `_______________________________`

**Repository**:
- GitHub: `_______________________________`

## Notes

- Backend may sleep after 15 min (Render free tier)
- First request after sleep takes ~30 seconds
- Frontend is always active (Vercel)
- HTTPS required for geolocation

## Troubleshooting

If something doesn't work:

1. **Check Render Logs**: Dashboard → Logs
2. **Check Browser Console**: F12 → Console
3. **Verify URLs**: Ensure API_URL is correct
4. **Test Backend**: Use curl or Postman
5. **Clear Cache**: Hard refresh (Ctrl+Shift+R)

---

**Deployment Date**: _______________
**Status**: ⭕ Not Started | 🔄 In Progress | ✅ Complete
