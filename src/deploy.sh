#!/bin/bash
# Auto-deploy script for Vercel

# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel (sẽ yêu cầu email)
vercel login

# Deploy to Vercel
cd portfolio
vercel --yes

echo "Deploy hoàn tất!"
