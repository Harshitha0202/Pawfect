const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/owners', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// Define Owner Schema and Model
const ownerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  petPreference: { type: String, required: true },
  adoptionDate: { type: Date, default: Date.now },
});

const Owner = mongoose.model('Owner', ownerSchema);

// Endpoint to add owner details
app.post('/owners', async (req, res) => {
  try {
    const owner = new Owner(req.body);
    await owner.save();
    res.status(201).send({ message: 'Owner details saved successfully!', owner });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Endpoint to get all owner details
app.get('/owners', async (req, res) => {
  try {
    const owners = await Owner.find();
    res.status(200).send(owners);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Start the server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/owners`);
});
