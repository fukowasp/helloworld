import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve config as JavaScript
app.get('/config.js', (req, res) => {
  res.type('application/javascript');
  res.send(`
    const firebaseConfig = {
      apiKey: "${process.env.VITE_FIREBASE_API_KEY}",
      authDomain: "${process.env.VITE_FIREBASE_AUTH_DOMAIN}",
      projectId: "${process.env.VITE_FIREBASE_PROJECT_ID}",
      storageBucket: "${process.env.VITE_FIREBASE_STORAGE_BUCKET}",
      messagingSenderId: "${process.env.VITE_FIREBASE_MESSAGING_SENDER_ID}",
      appId: "${process.env.VITE_FIREBASE_APP_ID}",
      measurementId: "${process.env.VITE_FIREBASE_MEASUREMENT_ID}"
    };
  `);
});

// Serve root index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
