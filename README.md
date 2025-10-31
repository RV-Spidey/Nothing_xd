# Digital Products Store

A modern, responsive website to showcase and sell digital products with WhatsApp integration.

## Features

- 🎨 Beautiful, modern UI with gradient design
- 📱 Fully responsive (works on mobile, tablet, and desktop)
- 💬 Direct WhatsApp integration - click "Buy Now" to contact via WhatsApp
- 🎯 Easy to customize products and pricing

## Setup Instructions

1. **Update WhatsApp Number**
   - Open `script.js`
   - Replace `WHATSAPP_NUMBER` with your actual WhatsApp number
   - Format: Country code + number (no + or spaces)
   - Example: For India, if your number is 91234567890, use `911234567890`

2. **Add Your Products**
   - Open `index.html`
   - Copy the product card structure and modify:
     - Product icon (emoji)
     - Product name (h2)
     - Duration description
     - Price
     - Product name and price in the `onclick` attribute

3. **Customize**
   - Edit `styles.css` to change colors, fonts, and styling
   - Modify header text and footer in `index.html`

## How to Use

1. Open `index.html` in a web browser
2. Click "Buy Now" on any product
3. It will open WhatsApp with a pre-filled message

## Adding More Products

Example product card structure:
```html
<div class="product-card">
    <div class="product-icon">🎵</div>
    <h2>Spotify Premium</h2>
    <p class="duration">3 Months Subscription</p>
    <div class="price">₹30</div>
    <button class="buy-btn" onclick="redirectToWhatsApp('Spotify Premium - 3 Months', '₹30')">
        Buy Now
    </button>
</div>
```

## Technologies Used

- HTML5
- CSS3 (with gradients and animations)
- Vanilla JavaScript

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge)

