#!/bin/bash

# FamilyTask Rumble Cloud Deployment Script
# Usage: ./deploy-to-rumble.sh [landing-page|backend|all]

set -e

# Configuration - UPDATE THESE VALUES
VM_IP="${RUMBLE_VM_IP:-YOUR_VM_IP_HERE}"
VM_USER="${RUMBLE_VM_USER:-ubuntu}"
BACKEND_DIR="/home/ubuntu/backend"
LANDING_PAGE_DIR="/var/www/familytask"
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Functions
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ️  $1${NC}"
}

check_requirements() {
    print_info "Checking requirements..."
    
    if [ "$VM_IP" == "YOUR_VM_IP_HERE" ]; then
        print_error "Please set RUMBLE_VM_IP environment variable or update the script"
        exit 1
    fi
    
    if ! command -v ssh &> /dev/null; then
        print_error "SSH is required but not installed"
        exit 1
    fi
    
    if ! command -v scp &> /dev/null; then
        print_error "SCP is required but not installed"
        exit 1
    fi
    
    print_success "Requirements check passed"
}

deploy_landing_page() {
    print_info "Deploying landing page..."
    
    # Check if landing-page directory exists
    if [ ! -d "$PROJECT_ROOT/landing-page" ]; then
        print_error "landing-page directory not found"
        return 1
    fi
    
    # Upload files
    print_info "Uploading files to VM..."
    scp "$PROJECT_ROOT/landing-page"/* "$VM_USER@$VM_IP:/tmp/" || {
        print_error "Failed to upload landing page files"
        return 1
    }
    
    # Move files to web directory and set permissions
    print_info "Setting up files on VM..."
    ssh "$VM_USER@$VM_IP" "
        sudo mkdir -p $LANDING_PAGE_DIR
        sudo mv /tmp/*.html /tmp/*.css /tmp/*.js $LANDING_PAGE_DIR/ 2>/dev/null || true
        sudo chown -R www-data:www-data $LANDING_PAGE_DIR
        sudo chmod -R 755 $LANDING_PAGE_DIR
        sudo systemctl reload nginx || sudo systemctl restart nginx
    " || {
        print_error "Failed to set up files on VM"
        return 1
    }
    
    print_success "Landing page deployed successfully!"
    print_info "Visit: http://$VM_IP"
}

deploy_backend() {
    print_info "Deploying backend server..."
    
    # Check if backend directory exists
    if [ ! -d "$PROJECT_ROOT/backend" ]; then
        print_error "backend directory not found"
        return 1
    fi
    
    # Build backend
    print_info "Building backend..."
    cd "$PROJECT_ROOT/backend"
    
    if [ ! -f "package.json" ]; then
        print_error "package.json not found in backend directory"
        return 1
    fi
    
    npm install || {
        print_error "Failed to install dependencies"
        return 1
    }
    
    npm run build || {
        print_error "Failed to build backend"
        return 1
    }
    
    # Create deployment package
    print_info "Creating deployment package..."
    cd "$PROJECT_ROOT"
    tar -czf /tmp/backend-deploy.tar.gz \
        -C backend \
        dist/ package.json package-lock.json node_modules/ || {
        print_error "Failed to create deployment package"
        return 1
    }
    
    # Upload to VM
    print_info "Uploading backend to VM..."
    scp /tmp/backend-deploy.tar.gz "$VM_USER@$VM_IP:/tmp/" || {
        print_error "Failed to upload backend"
        return 1
    }
    
    # Extract and restart on VM
    print_info "Setting up backend on VM..."
    ssh "$VM_USER@$VM_IP" "
        mkdir -p $BACKEND_DIR
        cd $BACKEND_DIR
        tar -xzf /tmp/backend-deploy.tar.gz
        npm install --production
        pm2 restart familytask-backend || pm2 start dist/main.js --name familytask-backend
        pm2 save
    " || {
        print_error "Failed to set up backend on VM"
        return 1
    }
    
    # Cleanup
    rm -f /tmp/backend-deploy.tar.gz
    
    print_success "Backend deployed successfully!"
    print_info "API should be available at: http://$VM_IP:3001"
}

deploy_all() {
    print_info "Deploying all components..."
    deploy_landing_page
    deploy_backend
    print_success "Full deployment complete!"
}

# Main script
main() {
    echo "🚀 FamilyTask Rumble Cloud Deployment"
    echo "======================================"
    echo ""
    
    check_requirements
    
    DEPLOY_TARGET="${1:-all}"
    
    case "$DEPLOY_TARGET" in
        landing-page)
            deploy_landing_page
            ;;
        backend)
            deploy_backend
            ;;
        all)
            deploy_all
            ;;
        *)
            echo "Usage: $0 [landing-page|backend|all]"
            echo ""
            echo "Options:"
            echo "  landing-page  - Deploy only the landing page"
            echo "  backend       - Deploy only the backend server"
            echo "  all           - Deploy both (default)"
            exit 1
            ;;
    esac
    
    echo ""
    print_success "Deployment completed!"
}

# Run main function
main "$@"

