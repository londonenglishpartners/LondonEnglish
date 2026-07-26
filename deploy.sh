#!/bin/bash

# LEP Platform Emergency Deployment Script
# Usage: ./deploy.sh [vercel-token]

set -e

echo "======================================"
echo "LEP Platform Deployment Script"
echo "======================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check for token
VERCEL_TOKEN=${1:-$VERCEL_TOKEN}

if [ -z "$VERCEL_TOKEN" ]; then
    echo -e "${RED}Error: Vercel token required${NC}"
    echo "Usage: ./deploy.sh <vercel-token>"
    echo "Or set VERCEL_TOKEN environment variable"
    exit 1
fi

echo -e "${YELLOW}Step 1: Installing dependencies...${NC}"
npm ci

echo ""
echo -e "${YELLOW}Step 2: Running build...${NC}"
NEXTAUTH_SECRET=$(openssl rand -base64 32)
NEXTAUTH_URL="https://www.londonenglishpartners.com"

echo "Build environment:"
echo "  NEXTAUTH_URL: $NEXTAUTH_URL"
echo ""

# Create .env.production for build
cat > .env.production << EOF
NEXTAUTH_URL=$NEXTAUTH_URL
NEXTAUTH_SECRET=$NEXTAUTH_SECRET
APP_URL=$NEXTAUTH_URL
APP_NAME=London English Partners
EOF

npm run build

echo ""
echo -e "${YELLOW}Step 3: Deploying to Vercel...${NC}"
echo ""

# Try deploying with token
if command -v npx &> /dev/null; then
    echo "Using npx vercel..."
    npx vercel --prod --yes --token="$VERCEL_TOKEN"
else
    echo -e "${RED}npx not found. Please install Node.js${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}======================================${NC}"
echo -e "${GREEN}Deployment Complete!${NC}"
echo -e "${GREEN}======================================${NC}"
echo ""
echo "Next steps:"
echo "  1. Configure environment variables in Vercel dashboard"
echo "  2. Add custom domain: londonenglishpartners.com"
echo "  3. Test booking flow and payments"
echo ""
echo "Environment variables to set in Vercel:"
echo "  - DATABASE_URL"
echo "  - NEXTAUTH_SECRET (save this: $NEXTAUTH_SECRET)"
echo "  - NEXTAUTH_URL"
echo "  - BREVO_API_KEY"
echo "  - STRIPE_* keys"
echo "  - FLUTTERWAVE_* keys"
