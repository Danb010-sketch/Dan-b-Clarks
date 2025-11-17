# Rumble Cloud Deployment Guide

This guide will help you deploy your FamilyTask landing page and backend server to **portal.rumble.cloud**.

## Prerequisites

1. **Rumble Cloud Account**
   - Sign up at [Rumble.com](https://rumble.com/register.php) if you don't have an account
   - Access the portal at [portal.rumble.cloud](https://portal.rumble.cloud/web/login)

2. **Local Requirements**
   - SSH client (for file transfer)
   - Node.js 18+ (for building backend)
   - Git (optional, for version control)

## Step 1: Set Up Rumble Cloud Project

1. **Log in to Portal**
   - Go to [portal.rumble.cloud](https://portal.rumble.cloud/web/login)
   - Sign in with your Rumble account

2. **Create Organization** (if needed)
   - Navigate to Organizations
   - Create a new organization for FamilyTask

3. **Create Project**
   - Within your organization, create a new project
   - Name it "familytask" or similar
   - This will be your deployment workspace

## Step 2: Create Virtual Machine for Backend Server

1. **Navigate to Compute**
   - In your project, go to the Compute section
   - Click "Create Virtual Machine"

2. **Configure VM**
   - **Name**: `familytask-backend`
   - **Image**: Ubuntu 22.04 LTS (recommended)
   - **Flavor**: Choose based on your needs:
     - Small: 1 vCPU, 2GB RAM (for testing)
     - Medium: 2 vCPU, 4GB RAM (for production)
   - **Network**: Select a public network
   - **SSH Key**: Add your SSH public key

3. **Create and Note IP Address**
   - After creation, note the public IP address
   - This will be used to access your server

## Step 3: Set Up Object Storage for Landing Page (Optional)

If you want to use Rumble Cloud's Object Storage for static hosting:

1. **Navigate to Object Storage**
   - Go to Object Storage in your project
   - Create a new container named "landing-page"

2. **Upload Landing Page Files**
   - Upload `index.html`
   - Upload `styles.css`
   - Upload `script.js`
   - Make `index.html` public/accessible

**Alternative**: Deploy landing page directly on the VM (see Step 4)

## Step 4: Deploy Landing Page to VM

### Option A: Using Nginx (Recommended)

1. **SSH into your VM**
   ```bash
   ssh ubuntu@YOUR_VM_IP_ADDRESS
   ```

2. **Install Nginx**
   ```bash
   sudo apt update
   sudo apt install nginx -y
   ```

3. **Create Landing Page Directory**
   ```bash
   sudo mkdir -p /var/www/familytask
   ```

4. **Upload Landing Page Files**
   From your local machine:
   ```bash
   scp landing-page/* ubuntu@YOUR_VM_IP:/tmp/
   ```
   
   Then on the VM:
   ```bash
   sudo mv /tmp/*.html /tmp/*.css /tmp/*.js /var/www/familytask/
   sudo chown -R www-data:www-data /var/www/familytask
   ```

5. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/familytask
   ```
   
   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name YOUR_DOMAIN_OR_IP;
       
       root /var/www/familytask;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```
   
   Enable the site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/familytask /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### Option B: Using Simple HTTP Server (Quick Test)

1. **SSH into VM**
   ```bash
   ssh ubuntu@YOUR_VM_IP_ADDRESS
   ```

2. **Install Python (if not installed)**
   ```bash
   sudo apt update
   sudo apt install python3 -y
   ```

3. **Upload files and start server**
   ```bash
   # On local machine
   scp -r landing-page/* ubuntu@YOUR_VM_IP:/home/ubuntu/landing-page/
   
   # On VM
   cd /home/ubuntu/landing-page
   python3 -m http.server 8000
   ```

## Step 5: Deploy Backend Server

1. **SSH into your VM**
   ```bash
   ssh ubuntu@YOUR_VM_IP_ADDRESS
   ```

2. **Install Node.js and Dependencies**
   ```bash
   # Install Node.js 18
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PostgreSQL (if using local database)
   sudo apt install postgresql postgresql-contrib -y
   
   # Install PM2 for process management
   sudo npm install -g pm2
   ```

3. **Upload Backend Files**
   From your local machine:
   ```bash
   # Create a tarball of backend
   cd /Users/clean/familytask-app
   tar -czf backend.tar.gz backend/
   
   # Upload to VM
   scp backend.tar.gz ubuntu@YOUR_VM_IP:/home/ubuntu/
   ```

4. **Extract and Set Up on VM**
   ```bash
   cd /home/ubuntu
   tar -xzf backend.tar.gz
   cd backend
   npm install
   ```

5. **Configure Environment Variables**
   ```bash
   nano .env
   ```
   
   Add:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=familytask_user
   DB_PASSWORD=your_secure_password
   DB_NAME=familytask
   JWT_SECRET=your_jwt_secret_key_here
   PORT=3001
   FRONTEND_URL=http://YOUR_VM_IP
   NODE_ENV=production
   ```

6. **Set Up PostgreSQL Database**
   ```bash
   sudo -u postgres psql
   ```
   
   In PostgreSQL:
   ```sql
   CREATE USER familytask_user WITH PASSWORD 'your_secure_password';
   CREATE DATABASE familytask OWNER familytask_user;
   GRANT ALL PRIVILEGES ON DATABASE familytask TO familytask_user;
   \q
   ```

7. **Build and Start Backend**
   ```bash
   npm run build
   
   # Start with PM2
   pm2 start dist/main.js --name familytask-backend
   pm2 save
   pm2 startup
   ```

8. **Configure Nginx as Reverse Proxy** (Optional but Recommended)
   ```bash
   sudo nano /etc/nginx/sites-available/familytask-api
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name api.YOUR_DOMAIN_OR_IP;
       
       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable:
   ```bash
   sudo ln -s /etc/nginx/sites-available/familytask-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

## Step 6: Configure Firewall

1. **Open Required Ports**
   - Port 80 (HTTP)
   - Port 443 (HTTPS - if using SSL)
   - Port 3001 (Backend API - if not using reverse proxy)
   - Port 22 (SSH)

2. **In Rumble Cloud Portal**
   - Go to Networking → Security Groups
   - Create or edit security group
   - Add rules for inbound traffic on ports 80, 443, 22

## Step 7: Set Up SSL/HTTPS (Recommended)

1. **Install Certbot**
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   ```

2. **Obtain SSL Certificate**
   ```bash
   sudo certbot --nginx -d your-domain.com
   ```

3. **Auto-renewal**
   Certbot sets up auto-renewal automatically

## Step 8: Update Landing Page to Point to Backend

Edit your landing page's `script.js` to point to your backend API:

```javascript
const API_BASE_URL = 'http://YOUR_VM_IP:3001'; // or https://api.your-domain.com
```

## Step 9: Verify Deployment

1. **Test Landing Page**
   - Visit `http://YOUR_VM_IP` or your domain
   - Verify all pages load correctly

2. **Test Backend API**
   ```bash
   curl http://YOUR_VM_IP:3001/health
   # or
   curl http://api.YOUR_DOMAIN/health
   ```

3. **Check PM2 Status**
   ```bash
   pm2 status
   pm2 logs familytask-backend
   ```

## Step 10: Monitoring and Maintenance

1. **Set Up Monitoring**
   - Use PM2 monitoring: `pm2 monit`
   - Set up log rotation
   - Monitor disk space and resources

2. **Backup Strategy**
   - Regular database backups
   - Backup configuration files
   - Use Rumble Cloud's backup features

3. **Update Process**
   ```bash
   # Pull latest code
   git pull  # if using git
   
   # Rebuild
   npm run build
   
   # Restart
   pm2 restart familytask-backend
   ```

## Quick Deployment Script

Save this as `deploy-to-rumble.sh`:

```bash
#!/bin/bash

VM_IP="YOUR_VM_IP_HERE"
VM_USER="ubuntu"

echo "🚀 Deploying FamilyTask to Rumble Cloud..."

# Deploy landing page
echo "📄 Deploying landing page..."
scp landing-page/* $VM_USER@$VM_IP:/tmp/
ssh $VM_USER@$VM_IP "sudo mv /tmp/*.html /tmp/*.css /tmp/*.js /var/www/familytask/ && sudo chown -R www-data:www-data /var/www/familytask && sudo systemctl reload nginx"

# Deploy backend
echo "⚙️  Deploying backend..."
cd backend
npm run build
tar -czf ../backend.tar.gz dist/ package.json package-lock.json
cd ..
scp backend.tar.gz $VM_USER@$VM_IP:/tmp/
ssh $VM_USER@$VM_IP "cd /home/ubuntu/backend && tar -xzf /tmp/backend.tar.gz && npm install --production && pm2 restart familytask-backend"

echo "✅ Deployment complete!"
```

Make it executable:
```bash
chmod +x deploy-to-rumble.sh
```

## Troubleshooting

### Landing Page Not Loading
- Check Nginx status: `sudo systemctl status nginx`
- Check Nginx logs: `sudo tail -f /var/log/nginx/error.log`
- Verify files are in `/var/www/familytask`

### Backend Not Starting
- Check PM2 logs: `pm2 logs familytask-backend`
- Verify environment variables: `cat .env`
- Check database connection
- Verify port 3001 is accessible

### Database Connection Issues
- Verify PostgreSQL is running: `sudo systemctl status postgresql`
- Check database credentials in `.env`
- Test connection: `psql -U familytask_user -d familytask`

## Next Steps

1. **Set up custom domain** in Rumble Cloud DNS
2. **Configure CDN** for static assets
3. **Set up automated backups**
4. **Enable monitoring and alerts**
5. **Configure CI/CD pipeline** for automated deployments

## Support Resources

- [Rumble Cloud Documentation](https://docs.rumble.cloud)
- [Rumble Cloud Portal](https://portal.rumble.cloud)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [PM2 Documentation](https://pm2.keymetrics.io/docs/)

---

**Note**: Replace `YOUR_VM_IP`, `YOUR_DOMAIN`, and other placeholders with your actual values.

