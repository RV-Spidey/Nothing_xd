// WhatsApp phone number - REPLACE THIS with your actual WhatsApp number
// Format: country code + number (e.g., 911234567890 for India)
const WHATSAPP_NUMBER = '919061902295'; // Change this to your WhatsApp number

function redirectToWhatsApp(productName, price) {
    // Create the message
    const message = `Hi! I'm interested in purchasing: ${productName} for ${price}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new window/tab
    window.open(whatsappURL, '_blank');
}

