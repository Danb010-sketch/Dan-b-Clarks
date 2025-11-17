#!/bin/bash

# Rumble Cloud VM Initial Setup Script
# Run this script ONCE on your Rumble Cloud VM to set up the environment
# Usage: Run this script on your VM: bash <(curl -s https://raw.githubusercontent.com/your-repo/setup.sh) 
# Or upload and run: bash rumble-cloud-setup.sh

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${GREEN}🚀 Setting up FamilyTask on Rumble Cloud VM${NC}"
echo ""

# Update system
echo -e "${YELLOW}📦 Updating system packages...${NC}"
sudo apt update
sudo apt upgrade -y

# Install Node.js 18
echo -e "${YELLOW}📦 Installing Node.js 18...${NC}"
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
else
    echo "Node.js already installed: $(node --version)"
fi

# Install PostgreSQL
echo -e "${YELLOW}📦 Installing PostgreSQL...${NC}"
if ! command -v psql &> /dev/null; then
    sudo apt install postgresql postgresql-contrib -y
    sudo systemctl start postgresql
    sudo systemctl enable postgresql
else
    echo "PostgreSQL already installed"
fi

# Install Nginx
echo -e "${YELLOW}📦 Installing Nginx...${NC}"
if ! command -v nginx &> /dev/null; then
    sudo apt install nginx -y
    sudo systemctl start nginx
    sudo systemctl enable nginx
else
    echo "Nginx already installed"
fi

# Install PM2
echo -e "${YELLOW}📦 Installing PM2...${NC}"
if ! command -v pm2 &> /dev/null; then
    sudo npm install -g pm2
    pm2 startup systemd -u $USER --hp $HOME
else
    echo "PM2 already installed"
fi

# Install Certbot for SSL
echo -e "${YELLOW}📦 Installing Certbot...${NC}"
sudo apt install certbot python3-certbot-nginx -y

# Create directories
echo -e "${YELLOW}📁 Creating directories...${NC}"
sudo mkdir -p /var/www/familytask
sudo mkdir -p /home/$USER/backend
sudo chown -R $USER:$USER /home/$USER/backend

# Configure Nginx for landing page
echo -e "${YELLOW}⚙️  Configuring Nginx...${NC}"
sudo tee /etc/nginx/sites-available/familytask > /dev/null <<EOF
server {
    listen 80;
    server_name _;
    
    root /var/www/familytask;
    index index.html;
    
    location / {
        try_files \$uri \$uri/ =404;
    }
}
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/familytask /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx

# Set up PostgreSQL database
echo -e "${YELLOW}🗄️  Setting up PostgreSQL...${NC}"
read -p "Enter database password for 'familytask_user': " DB_PASSWORD
DB_PASSWORD=${DB_PASSWORD:-$(openssl rand -base64 32)}

sudo -u postgres psql <<EOF
CREATE USER familytask_user WITH PASSWORD '$DB_PASSWORD';
CREATE DATABASE familytask OWNER familytask_user;
GRANT ALL PRIVILEGES ON DATABASE familytask TO familytask_user;
\q
EOF

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Create .env file in /home/$USER/backend with:"
echo "   DB_HOST=localhost"
echo "   DB_PORT=5432"
echo "   DB_USERNAME=familytask_user"
echo "   DB_PASSWORD=$DB_PASSWORD"
echo "   DB_NAME=familytask"
echo "   JWT_SECRET=$(openssl rand -base64 32)"
echo "   PORT=3001"
echo "   FRONTEND_URL=http://$(curl -s ifconfig.me)"
echo "   NODE_ENV=production"
echo ""
echo "2. Deploy your application using the deploy script"
echo "3. Configure firewall rules in Rumble Cloud portal"
echo "4. Set up SSL certificate with: sudo certbot --nginx -d your-domain.com"

