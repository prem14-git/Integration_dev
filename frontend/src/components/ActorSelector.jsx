import { useState, useEffect } from 'react';
import { Search, Play, Globe, Lock, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';

const ActorSelector = ({ apiKey, onActorSelect, onError }) => {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredActors, setFilteredActors] = useState([]);

  useEffect(() => {
    fetchActors();
  }, [apiKey]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredActors(actors);
    } else {
      const filtered = actors.filter(actor =>
        actor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (actor.description && actor.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredActors(filtered);
    }
  }, [searchTerm, actors]);

  const fetchActors = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/apify/actors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ apiKey }),
      });

      const data = await response.json();
      console.log('Frontend received data:', data);

      if (data.success) {
        const actorsArray = Array.isArray(data.actors) ? data.actors : [];
        setActors(actorsArray);
      } else {
        onError(data.error || 'Failed to fetch actors');
      }
    } catch (error) {
      console.error('Frontend error:', error);
      onError('Failed to fetch actors. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchActors();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-100 border-t-blue-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Play className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Loading Your Actors
          </h2>
          <p className="text-gray-600">
            Fetching actors from your Apify account...
          </p>
        </div>
      </div>
    );
  }

  if (actors.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="text-center">
          <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No Actors Found
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            You don't have any actors in your Apify account yet. Create your first actor to get started with web scraping and automation.
          </p>
          <a
            href="https://console.apify.com/actors"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Create Your First Actor
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100">
      {/* Header */}
      <div className="border-b border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Select an Actor
            </h2>
            <p className="text-gray-600 mt-1">
              Choose from {actors.length} actor{actors.length !== 1 ? 's' : ''} in your Apify account
            </p>
          </div>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search actors by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      {/* Actor List */}
      <div className="p-6">
        {filteredActors.length === 0 ? (
          <div className="text-center py-8">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No actors match your search.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredActors.map((actor) => (
              <div
                key={actor.id}
                className="group border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md cursor-pointer transition-all duration-200 hover:bg-blue-50/30"
                onClick={() => onActorSelect(actor)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-blue-100 rounded-lg p-2 group-hover:bg-blue-200 transition-colors">
                        <Play className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-lg truncate group-hover:text-blue-900">
                          {actor.name}
                        </h3>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1">
                            {actor.isPublic ? (
                              <>
                                <Globe className="w-4 h-4 text-green-500" />
                                <span className="text-sm text-green-600 font-medium">Public</span>
                              </>
                            ) : (
                              <>
                                <Lock className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-600 font-medium">Private</span>
                              </>
                            )}
                          </div>
                          <span className="text-sm text-gray-400">•</span>
                          <span className="text-sm text-gray-500 font-mono">
                            {actor.id}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {actor.description && (
                      <p className="text-gray-600 text-sm leading-relaxed mt-3 line-clamp-2">
                        {actor.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-blue-600 text-white p-2 rounded-lg shadow-sm">
                      <Play className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-xl">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredActors.length} of {actors.length} actors
          </span>
          <a
            href="https://console.apify.com/actors"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
          >
            Manage in Apify Console
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ActorSelector;