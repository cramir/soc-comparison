# SOC Comparison Dashboard - Deployment Guide

## Coolify Deployment

### Prerequisites
- Coolify instance running
- GitHub repository: https://github.com/cramir/soc-comparison

### Deployment Steps

1. **In Coolify Dashboard:**
   - Create new resource → Application
   - Select "From Git Repository"
   - Repository: `https://github.com/cramir/soc-comparison`
   - Branch: `master`
   - Build Pack: `Nixpacks` (auto-detected for Next.js)

2. **Configuration:**
   - Port: `3000` (default)
   - Build Command: `npm run build` (auto-detected)
   - Start Command: `npm start` (auto-detected)

3. **Environment Variables:**
   - `BEEHIIV_API_KEY` - Your Beehiiv API key (get from https://app.beehiiv.com/settings/api)
   - `BEEHIIV_PUBLICATION_ID` - Your Beehiiv publication ID

4. **Domain:**
   - Add your custom domain (e.g., `soc.blanketdev.com`)
   - Enable SSL (Let's Encrypt)

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

### Beehiiv Setup

1. Create account at https://beehiiv.com
2. Create a publication
3. Get API credentials:
   - Go to Settings → API
   - Create API key
   - Copy Publication ID from URL (e.g., `pub_abc123`)
4. Add credentials to Coolify environment variables

### Post-Deployment

1. Visit your domain
2. Test email capture form
3. Verify Beehiiv receives subscriptions
4. Check analytics in Beehiiv dashboard

## Local Development

```bash
cd soc-comparison
npm install
npm run dev
```

Visit http://localhost:3000

## Data Updates

The comparison data is static in `data/platforms.ts`. To update:

1. Edit `data/platforms.ts`
2. Update platform information
3. Commit and push changes
4. Coolify will auto-deploy (if enabled)

## Monitoring

- **Coolify logs**: Check application logs in Coolify dashboard
- **Beehiiv analytics**: View subscriber growth in Beehiiv dashboard
- **Uptime**: Configure uptime monitoring in Coolify

## Support

- Repository: https://github.com/cramir/soc-comparison
- Data source: SOC research docs in workspace-soc-research
