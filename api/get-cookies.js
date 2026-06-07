export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Return the latest cookie if it exists
  if (global.latestCookie) {
    const cookieToSend = global.latestCookie;
    global.latestCookie = null; // Clear after sending

    return res.status(200).json({
      success: true,
      cookies: [cookieToSend]
    });
  }

  // No new cookie
  return res.status(200).json({
    success: true,
    cookies: []
  });
}
