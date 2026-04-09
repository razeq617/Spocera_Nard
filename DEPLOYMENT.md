# Spocera Nard — Deployment Guide

## Prerequisites

- Node.js 18+
- MongoDB database (local or Atlas)
- API keys: GLM (Modal Research), NewsAPI, GNews, Mediastack
- Domain: `spocera.nard.ca`

---

## 1. Environment Variables

Copy the example file and fill in real values:

```bash
cp server/.env.example server/.env
```

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/spocera` |
| `JWT_SECRET` | Strong random string for signing tokens | Use `openssl rand -hex 32` |
| `GLM_API_KEY` | GLM API key from Modal Research | `modalresearch_...` |
| `GLM_API_BASE_URL` | GLM API base URL | `https://api.us-west-2.modal.direct/v1` |
| `GLM_MODEL` | GLM model name | `zai-org/GLM-5.1-FP8` |
| `NEWS_API_KEY` | NewsAPI.org key | `your_key` |
| `GNEWS_API_KEY` | GNews API key | `your_key` |
| `MEDIASTACK_API_KEY` | Mediastack API key | `your_key` |
| `ADMIN_EMAIL` | Default admin email | `admin@spoceranard.com` |
| `ADMIN_PASSWORD` | Strong admin password | Min 12 chars, mixed case + symbols |
| `CORS_ORIGIN` | Frontend URL | `https://spocera.nard.ca` |
| `NODE_ENV` | Environment | `production` |

**Important:** Generate a strong JWT secret:

```bash
openssl rand -hex 32
```

---

## 2. Install Dependencies

```bash
npm run install:all
```

---

## 3. Build the Client

```bash
cd client
npm run build
```

This outputs static files to `client/dist/`. The Express server serves these in production mode.

---

## 4. Seed the Database (Optional)

Populate with sample articles for testing:

```bash
npm run seed
```

---

## 5. Run the Server

```bash
cd server
NODE_ENV=production node server.js
```

The server will:
- Connect to MongoDB
- Create a default admin user if none exists
- Create default rewriting rules if none exist
- Start the cron job (fetches news every 2 hours)
- Serve the React app on the configured port

---

## 6. Deploy to Google Cloud VPS

### 6.1 Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Nginx
sudo apt install -y nginx

# Install PM2 for process management
sudo npm install -g pm2
```

### 6.2 Clone & Build

```bash
git clone <your-repo-url> /var/www/spocera
cd /var/www/spocera
npm run install:all
cd client && npm run build && cd ..
```

### 6.3 Configure Environment

```bash
cd server
cp .env.example .env
nano .env  # Fill in production values
```

### 6.4 Start with PM2

```bash
cd /var/www/spocera/server
pm2 start server.js --name spocera -i 1
pm2 save
pm2 startup  # Auto-restart on reboot
```

### 6.5 Nginx Reverse Proxy

Create `/etc/nginx/sites-available/spocera`:

```nginx
server {
    listen 80;
    server_name spocera.nard.ca;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    client_max_body_size 10m;
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/spocera /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6.6 DNS Configuration

Point `spocera.nard.ca` to your Google Cloud VPS IP:

1. Go to afraid.org DNS management
2. Add an A record: `spocera` → `<your-vps-ip>`
3. Wait for DNS propagation (can take a few minutes to hours)

### 6.7 Firewall (Google Cloud)

Allow HTTP/HTTPS traffic:

```bash
# Or configure via Google Cloud Console > VPC Network > Firewall
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 22
```

### 6.8 SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d spocera.nard.ca
```

Certbot will auto-renew. Verify:

```bash
sudo certbot renew --dry-run
```

---

## 7. Post-Deploy Checklist

- [ ] Admin login works at `https://spocera.nard.ca/admin/login`
- [ ] News agent runs from admin panel
- [ ] Subscribe modal sends requests successfully
- [ ] All pages load without errors (Home, Categories, Article, Search, About, Contact, Privacy, Terms)
- [ ] CORS is set to `https://spocera.nard.ca`
- [ ] HTTPS is active (check padlock in browser)
- [ ] Rate limiting is working (test with rapid requests)
- [ ] Cron job is fetching news every 2 hours (check PM2 logs)
- [ ] Social links in footer point to real profiles
- [ ] Contact form is connected to a real backend/email service

---

## 8. Monitoring & Maintenance

### View Logs

```bash
pm2 logs spocera
```

### Restart Server

```bash
pm2 restart spocera
```

### Update & Redeploy

```bash
cd /var/www/spocera
git pull origin main
npm run install:all
cd client && npm run build
pm2 restart spocera
```

### Database Backup

```bash
mongodump --uri="mongodb+srv://..." --out=./backup/$(date +%Y%m%d)
```

### Run Agent Manually

From the admin panel at `https://spocera.nard.ca/admin/agent`, click **Run Agent Now**, or:

```bash
cd /var/www/spocera/server
node -e "require('./services/newsAgent').runAll().then(r => console.log(r)).catch(e => console.error(e))"
```
