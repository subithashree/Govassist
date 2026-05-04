const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Sample Government Schemes Data
const governmentSchemes = [
  {
    id: 1,
    name: "Pradhan Mantri Awas Yojana",
    category: "Housing",
    description: "Housing for all by 2022 scheme providing affordable housing to urban poor.",
    eligibility: "Annual income less than ₹6 lakhs, must not own a pucca house",
    benefits: "Subsidy on home loans, financial assistance for construction",
    applicationProcess: "Online through official website or Common Service Centers",
    documentsRequired: ["Aadhaar Card", "Income Certificate", "Bank Account Details"],
    website: "https://pmaymis.gov.in",
    contact: "1800-11-6163"
  },
  {
    id: 2,
    name: "Ayushman Bharat Yojana",
    category: "Healthcare",
    description: "National Health Protection Scheme providing health coverage up to ₹5 lakh per family per year.",
    eligibility: "Families in SECC database, based on deprivation criteria",
    benefits: "Cashless treatment, coverage for secondary and tertiary care",
    applicationProcess: "Check eligibility online, visit empaneled hospitals",
    documentsRequired: ["Aadhaar Card", "Ration Card", "Income Certificate"],
    website: "https://pmjay.gov.in",
    contact: "14555"
  },
  {
    id: 3,
    name: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    description: "Direct income support scheme for farmers providing ₹6000 per year.",
    eligibility: "Small and marginal farmer families",
    benefits: "Financial assistance of ₹6000 per year in three installments",
    applicationProcess: "Online through PM-KISAN portal or Common Service Centers",
    documentsRequired: ["Aadhaar Card", "Land Records", "Bank Account Details"],
    website: "https://pmkisan.gov.in",
    contact: "155261"
  }
];

// Routes
app.get('/api/schemes', (req, res) => {
  const { category, search } = req.query;
  
  let filteredSchemes = governmentSchemes;
  
  if (category && category !== 'all') {
    filteredSchemes = filteredSchemes.filter(scheme => 
      scheme.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (search) {
    filteredSchemes = filteredSchemes.filter(scheme =>
      scheme.name.toLowerCase().includes(search.toLowerCase()) ||
      scheme.description.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    count: filteredSchemes.length,
    data: filteredSchemes
  });
});

app.get('/api/schemes/categories', (req, res) => {
  const categories = [...new Set(governmentSchemes.map(scheme => scheme.category))];
  res.json({
    success: true,
    data: categories
  });
});

app.get('/api/schemes/:id', (req, res) => {
  const scheme = governmentSchemes.find(s => s.id === parseInt(req.params.id));
  
  if (!scheme) {
    return res.status(404).json({
      success: false,
      message: 'Scheme not found'
    });
  }
  
  res.json({
    success: true,
    data: scheme
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'GovAssist Backend is running successfully!',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📍 Schemes API: http://localhost:${PORT}/api/schemes`);
});