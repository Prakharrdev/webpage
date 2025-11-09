#!/bin/bash

# Test Open Graph and Twitter Card Meta Tags
# Usage: ./verify-og-tags.sh https://sigbed-acm-muj.vercel.app

URL="${1:-https://sigbed-acm-muj.vercel.app}"

echo "🔍 Checking Open Graph and Twitter meta tags for: $URL"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Fetch the page HTML
HTML=$(curl -s "$URL")

# Extract and display Open Graph tags
echo "📱 Open Graph Tags:"
echo "$HTML" | grep -o '<meta property="og:[^"]*" content="[^"]*"' | while read -r line; do
    property=$(echo "$line" | sed -n 's/.*property="\([^"]*\)".*/\1/p')
    content=$(echo "$line" | sed -n 's/.*content="\([^"]*\)".*/\1/p')
    echo "  ✓ $property: $content"
done

echo ""
echo "🐦 Twitter Card Tags:"
echo "$HTML" | grep -o '<meta name="twitter:[^"]*" content="[^"]*"' | while read -r line; do
    name=$(echo "$line" | sed -n 's/.*name="\([^"]*\)".*/\1/p')
    content=$(echo "$line" | sed -n 's/.*content="\([^"]*\)".*/\1/p')
    echo "  ✓ $name: $content"
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🔗 Test your preview at:"
echo "  • Meta Debugger: https://developers.facebook.com/tools/debug/?q=$URL"
echo "  • Twitter Card Validator: https://cards-dev.twitter.com/validator"
echo "  • LinkedIn Inspector: https://www.linkedin.com/post-inspector/"
echo ""
