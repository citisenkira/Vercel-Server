export default async function handler(req, res) {
  // Enable CORS for Chrome extensions
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { cookie } = req.body;

  if (!cookie) {
    return res.status(400).json({ error: 'No cookie provided' });
  }

  console.log("✅ New cookie received");

  global.cookies = global.cookies || [];
  global.cookies.unshift({
    cookie: cookie,
    timestamp: Date.now()
  });

  if (global.cookies.length > 20) {
    global.cookies.length = 20;
  }

  return res.status(200).json({ 
    success: true, 
    message: "Cookie received successfully" 
  });
}
