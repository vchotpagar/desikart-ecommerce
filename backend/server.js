const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// सॅम्पल प्रॉडक्ट्स डेटा (पुढे आपण याला RDS डेटाबेसशी जोडू)
const products = [
  { id: 1, name: "Premium Alphonso Mangoes (1 Dozen)", price: 1200, stock: 50 },
  { id: 2, name: "Flavoured Dry Fruits Combo Pack", price: 650, stock: 120 },
  { id: 3, name: "Kolhapuri Leather Sandals", price: 950, stock: 30 }
];

// ALB Health Check साठी महत्त्वाचा रूट
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'UP', service: 'DesiKart Backend API' });
});

// प्रॉडक्ट्स लिस्ट API
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server running on port ${PORT}`);
});