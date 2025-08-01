// Validate API key
export const validateApiKey = async (req, res) => {
  try {
    const { apiKey } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    // Simple validation - we'll test it by making a request to Apify
    const axios = await import('axios');
    const response = await axios.default.get('https://api.apify.com/v2/users/me', {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    res.json({
      success: true,
      user: response.data
    });
  } catch (error) {
    res.status(400).json({
      error: 'Invalid API key'
    });
  }
}; 