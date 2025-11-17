# Quick Start: Deploy to Rumble Cloud

## 🚀 Fast Deployment (5 Steps)

### Step 1: Set Up Rumble Cloud VM
1. Log in to [portal.rumble.cloud](https://portal.rumble.cloud)
2. Create a project
3. Create a VM (Ubuntu 22.04, 2GB RAM minimum)
4. Note your VM's public IP address

### Step 2: Initial VM Setup
SSH into your VM and run:
```bash
ssh ubuntu@YOUR_VM_IP
```

Then upload and run the setup script:
```bash
# From your local machine
scp rumble-cloud-setup.sh ubuntu@YOUR_VM_IP:/home/ubuntu/
ssh ubuntu@YOUR_VM_IP "bash /home/ubuntu/rumble-cloud-setup.sh"
```

Or run commands manually (see full guide).

### Step 3: Configure Environment
On your VM, create the backend `.env` file:
```bash
nano /home/ubuntu/backend/.env
```

Add:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=familytask_user
DB_PASSWORD=your_password_from_setup
DB_NAME=familytask
JWT_SECRET=your_random_secret_key
PORT=3001
FRONTEND_URL=http://YOUR_VM_IP
NODE_ENV=production
```

### Step 4: Deploy Your Application
From your local machine, set the VM IP and deploy:
```bash
export RUMBLE_VM_IP="YOUR_VM_IP_HERE"
./deploy-to-rumble.sh all
```

Or deploy individually:
```bash
./deploy-to-rumble.sh landing-page  # Just landing page
./deploy-to-rumble.sh backend       # Just backend
./deploy-to-rumble.sh all          # Both
```

### Step 5: Configure Firewall
In Rumble Cloud portal:
1. Go to Networking → Security Groups
2. Add inbound rules:
   - Port 80 (HTTP)
   - Port 443 (HTTPS)
   - Port 22 (SSH)
   - Port 3001 (Backend API - optional if using reverse proxy)

## ✅ Verify Deployment

1. **Landing Page**: Visit `http://YOUR_VM_IP`
2. **Backend API**: Test with `curl http://YOUR_VM_IP:3001/health`

## 📝 Important Files

- **Full Guide**: `RUMBLE_CLOUD_DEPLOYMENT.md`
- **Deploy Script**: `deploy-to-rumble.sh`
- **Setup Script**: `rumble-cloud-setup.sh`

## 🔧 Troubleshooting

**Landing page not loading?**
```bash
ssh ubuntu@YOUR_VM_IP
sudo systemctl status nginx
sudo tail -f /var/log/nginx/error.log
```

**Backend not working?**
```bash
ssh ubuntu@YOUR_VM_IP
pm2 status
pm2 logs familytask-backend
```

**Database issues?**
```bash
ssh ubuntu@YOUR_VM_IP
sudo systemctl status postgresql
psql -U familytask_user -d familytask
```

## 🔐 SSL Setup (Optional but Recommended)

```bash
ssh ubuntu@YOUR_VM_IP
sudo certbot --nginx -d your-domain.com
```

## 📚 Next Steps

1. Set up custom domain in Rumble Cloud DNS
2. Configure automated backups
3. Set up monitoring
4. Enable CI/CD for automated deployments

For detailed instructions, see `RUMBLE_CLOUD_DEPLOYMENT.md`.

