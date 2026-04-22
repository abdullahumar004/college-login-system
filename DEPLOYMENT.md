# Deployment Guide - Render Platform

This guide will walk you through deploying the College Login System to Render.

## Prerequisites

- GitHub account
- Render account (free tier available at https://render.com)
- Your code pushed to a GitHub repository

## Step-by-Step Deployment

### Step 1: Prepare Your Repository

1. Ensure all code is committed and pushed to GitHub:
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. Verify these files exist in your repository:
   - `render.yaml` (in root directory)
   - `backend/database/init.sql`
   - `backend/.env.example`
   - `frontend/.env.example`

### Step 2: Create Render Account

1. Go to https://render.com
2. Sign up with your GitHub account
3. Authorize Render to access your repositories

### Step 3: Deploy Using render.yaml (Automatic)

1. From Render Dashboard, click **"New +"** → **"Blueprint"**
2. Connect your GitHub repository
3. Render will detect `render.yaml` and show:
   - Backend Web Service
   - Frontend Static Site
   - PostgreSQL Database
4. Click **"Apply"** to create all services
5. Wait for deployment to complete (5-10 minutes)

### Step 4: Initialize Database

After deployment completes:

1. Go to your PostgreSQL database in Render dashboard
2. Click **"Connect"** → **"External Connection"**
3. Copy the connection string
4. Use a PostgreSQL client or Render's shell to run:
```bash
psql <connection-string> < backend/database/init.sql
```

Or use Render's built-in shell:
1. Go to backend service
2. Click **"Shell"**
3. Run:
```bash
cd backend
psql $DATABASE_URL < database/init.sql
```

### Step 5: Configure Environment Variables

#### Backend Service

Render will auto-configure most variables from `render.yaml`, but verify:

1. Go to backend service → **"Environment"**
2. Verify these variables exist:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `DATABASE_URL` (auto-linked from database)
   - `JWT_SECRET` (auto-generated)
   - `JWT_EXPIRATION=24h`
   - `BCRYPT_ROUNDS=10`
   - `FRONTEND_URL` (update with your frontend URL)

3. Update `FRONTEND_URL` with your actual frontend URL:
   - Format: `https://your-frontend-name.onrender.com`

#### Frontend Service

1. Go to frontend service → **"Environment"**
2. Verify `VITE_API_URL` points to your backend:
   - Format: `https://your-backend-name.onrender.com`

### Step 6: Verify Deployment

1. **Check Backend Health**:
   - Visit: `https://your-backend-name.onrender.com/health`
   - Should return: `{"status":"healthy","database":"connected"}`

2. **Test Frontend**:
   - Visit: `https://your-frontend-name.onrender.com`
   - You should see the login page

3. **Test Registration**:
   - Click "Register here"
   - Create a test account
   - Verify you can login

### Step 7: Update CORS Settings (If Needed)

If you get CORS errors:

1. Go to backend service → **"Environment"**
2. Update `FRONTEND_URL` to match your exact frontend URL
3. Click **"Save Changes"**
4. Service will automatically redeploy

## Manual Deployment (Alternative)

If you prefer manual setup instead of using render.yaml:

### Create Database

1. Dashboard → **"New +"** → **"PostgreSQL"**
2. Name: `college-login-db`
3. Database: `college_login`
4. Plan: Free
5. Click **"Create Database"**
6. Wait for provisioning
7. Run init.sql script (see Step 4 above)

### Create Backend Service

1. Dashboard → **"New +"** → **"Web Service"**
2. Connect your repository
3. Configure:
   - **Name**: `college-login-backend`
   - **Region**: Oregon (or closest to you)
   - **Branch**: `main`
   - **Root Directory**: Leave empty
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Plan**: Free

4. Add Environment Variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `DATABASE_URL=<from-database-internal-url>`
   - `JWT_SECRET=<generate-random-32-char-string>`
   - `JWT_EXPIRATION=24h`
   - `BCRYPT_ROUNDS=10`
   - `FRONTEND_URL=<will-add-after-frontend-deployed>`

5. Click **"Create Web Service"**

### Create Frontend Service

1. Dashboard → **"New +"** → **"Static Site"**
2. Connect your repository
3. Configure:
   - **Name**: `college-login-frontend`
   - **Region**: Oregon
   - **Branch**: `main`
   - **Root Directory**: Leave empty
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`

4. Add Environment Variable:
   - `VITE_API_URL=<your-backend-url>`

5. Click **"Create Static Site"**

### Link Services

1. Go back to backend service
2. Update `FRONTEND_URL` with your frontend URL
3. Save and redeploy

## Troubleshooting

### Build Failures

**Backend build fails:**
- Check `package.json` exists in backend directory
- Verify all dependencies are listed
- Check build logs for specific errors

**Frontend build fails:**
- Ensure TypeScript compiles without errors locally
- Check `vite.config.ts` is correct
- Verify all imports are correct

### Database Connection Issues

**"Database disconnected" in health check:**
- Verify DATABASE_URL is set correctly
- Check database is running (not suspended)
- Ensure init.sql was run successfully

**"relation 'users' does not exist":**
- Run the init.sql script:
```bash
psql $DATABASE_URL < backend/database/init.sql
```

### CORS Errors

**"CORS policy blocked":**
- Verify FRONTEND_URL in backend matches exact frontend URL
- Include protocol (https://)
- No trailing slash
- Redeploy backend after changing

### Authentication Issues

**"Invalid token" errors:**
- Ensure JWT_SECRET is set and consistent
- Check token is being sent in Authorization header
- Verify token hasn't expired

### Free Tier Limitations

Render free tier has some limitations:
- Services spin down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds
- 750 hours/month of runtime per service
- Database limited to 1GB storage

**To handle spin-down:**
- First load will be slow (30-60 seconds)
- Consider using a service like UptimeRobot to ping your app
- Or upgrade to paid tier for always-on services

## Monitoring

### View Logs

1. Go to service in Render dashboard
2. Click **"Logs"** tab
3. View real-time logs

### Check Metrics

1. Go to service
2. Click **"Metrics"** tab
3. View CPU, memory, and request metrics

### Set Up Alerts

1. Go to service
2. Click **"Settings"** → **"Notifications"**
3. Add email or Slack notifications

## Updating Your Deployment

### Automatic Deploys

Render automatically deploys when you push to your main branch:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

Render will:
1. Detect the push
2. Build your application
3. Deploy if build succeeds
4. Keep old version running until new version is ready

### Manual Deploys

1. Go to service in Render dashboard
2. Click **"Manual Deploy"** → **"Deploy latest commit"**

### Rollback

If something goes wrong:
1. Go to service → **"Events"**
2. Find previous successful deploy
3. Click **"Rollback to this version"**

## Custom Domain (Optional)

To use your own domain:

1. Go to service → **"Settings"** → **"Custom Domain"**
2. Add your domain
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning

## Cost Optimization

Free tier is sufficient for college assignment, but if you need more:

### Upgrade Options

- **Starter Plan** ($7/month per service):
  - Always-on (no spin-down)
  - More resources
  - Better performance

- **Database Upgrade** ($7/month):
  - 10GB storage
  - Better performance
  - Automatic backups

### Tips to Stay Free

- Use free tier for development/assignment
- Services spin down after 15 minutes (acceptable for demos)
- 750 hours/month is plenty for testing
- Delete services when assignment is complete

## Security Checklist

Before going live:

- [ ] Change JWT_SECRET to a strong random value
- [ ] Verify DATABASE_URL is using SSL
- [ ] Check CORS is configured correctly
- [ ] Ensure no .env files are committed
- [ ] Test all authentication flows
- [ ] Verify error messages don't expose sensitive data
- [ ] Check health endpoint works
- [ ] Test registration and login

## Support

If you encounter issues:

1. Check Render documentation: https://render.com/docs
2. View service logs for errors
3. Check Render status page: https://status.render.com
4. Contact Render support (free tier has community support)

## Conclusion

Your College Login System is now deployed! 🎉

- Backend API: `https://your-backend-name.onrender.com`
- Frontend: `https://your-frontend-name.onrender.com`
- Database: Managed PostgreSQL on Render

Remember to include these URLs in your assignment submission!
