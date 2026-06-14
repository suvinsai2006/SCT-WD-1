import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// ES Module __dirname replacement
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Home Route
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Crops API
app.get('/api/crops', (req, res) => {
const crops = [
{
id: 1,
name: 'Grains',
emoji: '🌽',
description: 'Non-GMO wheat grown via regenerative metrics.'
},
{
id: 2,
name: 'Fruits',
emoji: '🥑',
description: 'High-yield crops managed by automated drip lines.'
},
{
id: 3,
name: 'Herbs',
emoji: '🌿',
description: 'Medicinal raw botanicals raised in indoor environments.'
}
];

res.json(crops);
});

// Contact Form API
app.post('/api/contact', (req, res) => {
const { name, email, message } = req.body;

console.log('\n===== CONTACT FORM =====');
console.log('Name:', name);
console.log('Email:', email);
console.log('Message:', message);
console.log('========================\n');

res.status(200).json({
success: true,
message: 'Message received successfully!'
});
});

// Error Handler
app.use((err, req, res, next) => {
console.error(err);

res.status(500).json({
success: false,
message: 'Internal Server Error'
});
});

// 404 Route
app.use((req, res) => {
res.status(404).json({
success: false,
message: 'Route Not Found'
});
});

// Start Server
app.listen(PORT, () => {
console.log(`🌱 AgriTech Server Running`);
console.log(`👉 http://localhost:${PORT}`);
});
