import axios from 'axios';

const APIFY_BASE_URL = 'https://api.apify.com/v2';

// Helper function to make authenticated requests to Apify API
const makeApifyRequest = async (endpoint, apiKey) => {
  try {
    console.log(`Making request to: ${APIFY_BASE_URL}${endpoint}`);
    const response = await axios.get(`${APIFY_BASE_URL}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Response status:', response.status);
    console.log('Response data structure:', Object.keys(response.data));
    return response.data;
  } catch (error) {
    console.error('Apify API Error:', error.response?.status, error.response?.data);
    if (error.response?.status === 401) {
      throw new Error('Invalid API key');
    }
    throw new Error(error.response?.data?.message || 'Failed to fetch from Apify API');
  }
};

// Get user's actors
export const getActors = async (req, res) => {
  try {
    const { apiKey } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const actors = await makeApifyRequest('/acts', apiKey);
    
    // Debug: Log the structure to understand the response
    console.log('Actors response structure:', JSON.stringify(actors, null, 2));
    
    // Handle different possible response structures
    let userActors = [];
    if (actors.data && actors.data.items && Array.isArray(actors.data.items)) {
      // The correct structure: data.data.items
      userActors = actors.data.items;
    } else if (actors.data && Array.isArray(actors.data)) {
      // If data is an array, filter by username
      userActors = actors.data.filter(actor => actor.username === actors.username);
    } else if (Array.isArray(actors)) {
      // If the response is directly an array
      userActors = actors;
    } else if (actors.data && Array.isArray(actors.data.data)) {
      // If data.data is the array
      userActors = actors.data.data;
    } else {
      // Fallback: return all actors if we can't determine structure
      userActors = actors.data || actors || [];
    }
    
    res.json({
      success: true,
      actors: userActors
    });
  } catch (error) {
    console.error('Error fetching actors:', error);
    res.status(400).json({
      error: error.message
    });
  }
};

// Get actor schema/details
export const getActorSchema = async (req, res) => {
  try {
    const { actorId } = req.params;
    const { apiKey } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const actorDetails = await makeApifyRequest(`/acts/${actorId}`, apiKey);
    
    res.json({
      success: true,
      actor: actorDetails
    });
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};

// Execute actor
export const executeActor = async (req, res) => {
  try {
    const { actorId } = req.params;
    const { apiKey, inputs } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    if (!inputs) {
      return res.status(400).json({ error: 'Inputs are required' });
    }

    // Start the actor run
    const runResponse = await axios.post(`${APIFY_BASE_URL}/acts/${actorId}/runs`, {
      startSync: false
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      data: inputs
    });

    const runId = runResponse.data.data.id;
    
    // Wait for the run to complete and get results
    let runStatus = 'RUNNING';
    let attempts = 0;
    const maxAttempts = 30; // 30 seconds timeout
    
    while (runStatus === 'RUNNING' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
      
      const statusResponse = await axios.get(`${APIFY_BASE_URL}/acts/${actorId}/runs/${runId}`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      });
      
      runStatus = statusResponse.data.data.status;
      attempts++;
    }

    if (runStatus === 'SUCCEEDED') {
      // Get the results
      const resultsResponse = await axios.get(`${APIFY_BASE_URL}/acts/${actorId}/runs/${runId}/dataset/items`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      });
      
      res.json({
        success: true,
        results: resultsResponse.data,
        runId: runId
      });
    } else {
      res.status(400).json({
        error: `Actor execution failed with status: ${runStatus}`
      });
    }
  } catch (error) {
    res.status(400).json({
      error: error.response?.data?.message || error.message
    });
  }
}; 