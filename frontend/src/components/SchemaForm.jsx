import { useState, useEffect } from 'react';

const SchemaForm = ({ apiKey, actor, onSchemaLoaded, onError }) => {
  const [schema, setSchema] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchema();
  }, [actor]);

  const fetchSchema = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/apify/actors/${actor.id}/schema`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ apiKey }),
      });
      const data = await response.json();
      if (data.success) {
        setSchema(data.actor);
        onSchemaLoaded(data.actor);
      } else {
        onError(data.error || 'Failed to fetch actor schema');
      }
    } catch (error) {
      onError('Failed to fetch actor schema. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
        <div className="flex flex-col items-center justify-center min-h-[200px]">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading Actor Schema...</p>
        </div>
      </div>
    );
  }

  if (!schema) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Schema Not Available</h2>
          <p className="text-gray-500">Unable to load the input schema for this actor.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Actor Schema</h2>
      
      <div className="space-y-6">
        {/* Actor Details Section */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Actor Details</h3>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <dl className="grid grid-cols-1 gap-y-2 text-sm">
              <div>
                <dt className="font-medium text-gray-700">Name</dt>
                <dd className="text-gray-600">{schema.name}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-700">Description</dt>
                <dd className="text-gray-600">{schema.description || 'No description available'}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-700">Input Schema</dt>
                <dd className="text-gray-600">{schema.inputSchema ? 'Available' : 'Not available'}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Input Schema Section */}
        {schema.inputSchema && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Input Schema</h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <pre className="text-sm text-gray-700 font-mono bg-gray-100 p-3 rounded-md overflow-auto max-h-96">
                {JSON.stringify(schema.inputSchema, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchemaForm;