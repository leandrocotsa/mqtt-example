const express = require('express');
const bodyParser = require('body-parser');
const mqtt = require('mqtt');

// MQTT setup
// Connect to local Mosquitto MQTT container
const client = mqtt.connect('mqtt://localhost:1883');

client.on('connect', () => {
  console.log('Connected to local MQTT broker');
});

// Express setup
const app = express();
app.use(bodyParser.json());

// POST /order endpoint
app.post('/orders', (req, res) => {
  const order = req.body;

  // Validate required fields
  if (!order || !order.item || !order.qty || !order.userId || !order.email) {
    return res.status(400).json({ 
      error: 'Order must include item, qty, userId, and email' 
    });
  }

  // Assign an order ID
  order.id = Math.floor(Math.random() * 10000);

  // Publish to MQTT
  const topic = 'orders/new';
  client.publish(topic, JSON.stringify(order), { qos: 1 });

  console.log('Published order:', order);
  res.json({ status: 'Order received', order });
});

// Start server
const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Order Service listening on port ${PORT}`);
});
