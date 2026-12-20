const fs = require('fs');
const path = require('path');

async function testUpload() {
  const formData = new FormData();
  
  // Create a tiny dummy image (1x1 pixel PNG)
  const dummyImage = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
  
  const blob = new Blob([dummyImage], { type: 'image/png' });
  formData.append('image', blob, 'test.png');

  try {
    const res = await fetch(`${process.env.API_URL || 'http://localhost:8081/api'}/upload`, {
      method: 'POST',
      body: formData
    });
    
    if (!res.ok) {
      const text = await res.text();
      console.error("Upload failed:", res.status, text);
    } else {
      const data = await res.json();
      console.log("Upload success:", data);
    }
  } catch (err) {
    console.error("Error:", err);
  }
}

testUpload();
