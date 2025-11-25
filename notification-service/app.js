const mqtt = require('mqtt');

// Connect to the local Mosquitto MQTT broker
const client = mqtt.connect('mqtt://localhost:1883', { clean: false, clientId: 'notification-service' });



client.on('connect', () => {
  console.log('Notification Service connected to MQTT broker');

  // Subscribe to the orders/new topic
client.subscribe('orders/new', { qos: 1 }, (err) => {
    if (!err) {
      console.log('Subscribed to topic: orders/new');
    } else {
      console.error('Failed to subscribe:', err);
    }
  });
});

// Handle incoming messages
client.on('message', (topic, message) => {
  const order = JSON.parse(message.toString());
  console.log(`New order received: ${JSON.stringify(order)}`);

  // Simulate sending an email
  sendEmail(order);
});

// Dummy email function
function sendEmail(order) {
  const emailContent = `
    To: ${order.email}
    Subject: Your Order Confirmation (ID: ${order.id})
    Body:
    Hello User ${order.userId},
    Thank you for your order!
    Item: ${order.item}
    Quantity: ${order.qty}
`;

  console.log('--- Sending Email ---');
  console.log(emailContent);
  console.log('--- Email Sent ---\n');
}
