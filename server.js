const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Tourism data object (same as in HTML for reference; can be moved to DB)
const tourismData = {
  // 28 States
  "Andhra Pradesh": [
    { name: "Tirupati Tirumala", description: "Sacred hill town...", imageAlt: "...", hotels: ["ITC Kakatiya", ...] },
    // ... (Entire data object from frontend tourismData - too large to repeat; use the same from HTML)
  ],
  // 7 UTs
  "Delhi": [
    { name: "Red Fort", description: "Mughal fort...", hotels: ["ITC Maurya", ...] },
    // ... Rest from tourismData
  ]
};

// API Endpoints
app.get('/api/locations/:type', (req, res) => {
  const type = req.params.type;
  let locations = type === 'states' ? Object.keys(tourismData).filter(k => !['Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'].includes(k)) : ['Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'];
  res.json(locations);
});

app.get('/api/spots/:location', (req, res) => {
  const location = req.params.location;
  res.json(tourismData[location] || []);
});

app.get('/api/hotels/:spot', (req, res) => {
  const spot = req.params.spot;
  for (const loc in tourismData) {
    const found = tourismData[loc].find(s => s.name === spot);
    if (found) return res.json(found.hotels);
  }
  res.json([]);
});

app.get('/', (req, res) => res.sendFile(__dirname + '/index.html'));
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));