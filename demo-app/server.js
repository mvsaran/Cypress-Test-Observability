const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API endpoints to simulate latency and flakiness

app.get('/api/products', (req, res) => {
    // Artificial delay to simulate slowness
    setTimeout(() => {
        res.json([
            { id: 1, name: "Running Shoes", price: 120 },
            { id: 2, name: "Sneakers", price: 80 }
        ]);
    }, Math.random() * 2000 + 1000); // 1-3 seconds delay
});

app.post('/api/checkout', (req, res) => {
    // 30% chance of failure to simulate flakiness
    const isFlaky = Math.random() > 0.7;
    setTimeout(() => {
        if (isFlaky) {
            res.status(500).json({ error: "Checkout service unavailable" });
        } else {
            res.status(200).json({ success: true, orderId: "ORD12345" });
        }
    }, 1500);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Demo app listening on port ${PORT}`);
});
