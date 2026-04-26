const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/restaurantDB')
.then(() => console.log("✅ DB Connected"))
.catch(err => console.log(err));

// Order Model
const orderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  delivery: String
});

const Order = mongoose.model('Order', orderSchema);

// Create Order
app.post('/orders', async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});

// Get Orders
app.get('/orders', async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// Start Server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});