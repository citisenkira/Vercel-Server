export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  global.cookies = global.cookies || [];

  const cookiesToSend = [...global.cookies];
  global.cookies = [];

  return res.status(200).json({
    success: true,
    cookies: cookiesToSend
  });
}
