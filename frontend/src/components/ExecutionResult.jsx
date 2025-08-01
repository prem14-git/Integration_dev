import { useState } from 'react';
import { Play, RotateCcw, AlertCircle, CheckCircle, Code, Loader } from 'lucide-react';

const ExecutionResult = ({ apiKey, actor, schema, onExecutionComplete, onError, loading, setLoading }) => {
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('form');

  const handleInputChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/apify/actors/${actor.id}/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          apiKey,
          inputs: formData 
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.results);
        setActiveTab('results');
        onExecutionComplete(data.results);
      } else {
        onError(data.error || 'Failed to execute actor');
      }
    } catch (error) {
      onError('Failed to execute actor. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const renderInputField = (key, field) => {
    const fieldType = field.type || 'string';
    const isRequired = field.required !== false;
    
    switch (fieldType) {
      case 'boolean':
        return (
          <div key={key} className="space-y-2">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  type="checkbox"
                  id={key}
                  checked={formData[key] || false}
                  onChange={(e) => handleInputChange(key, e.target.checked)}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
              </div>
              <div className="ml-3">
                <label htmlFor={key} className="text-sm font-medium text-gray-900">
                  {field.title || key} 
                  {isRequired && <span className="text-red-500 ml-1">*</span>}
                </label>
                {field.description && (
                  <p className="text-sm text-gray-600 mt-1">{field.description}</p>
                )}
              </div>
            </div>
          </div>
        );
      
      case 'number':
        return (
          <div key={key} className="space-y-2">
            <label htmlFor={key} className="block text-sm font-medium text-gray-900">
              {field.title || key} 
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="number"
              id={key}
              value={formData[key] || ''}
              onChange={(e) => handleInputChange(key, e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder={field.description || field.title || key}
              required={isRequired}
            />
            {field.description && (
              <p className="text-sm text-gray-600">{field.description}</p>
            )}
          </div>
        );
      
      case 'array':
        return (
          <div key={key} className="space-y-2">
            <label htmlFor={key} className="block text-sm font-medium text-gray-900">
              {field.title || key} 
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              id={key}
              value={formData[key] || ''}
              onChange={(e) => handleInputChange(key, e.target.value)}
              rows={3}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder={field.description || "Enter array items (JSON format)"}
              required={isRequired}
            />
            {field.description && (
              <p className="text-sm text-gray-600">{field.description}</p>
            )}
          </div>
        );
      
      default:
        return (
          <div key={key} className="space-y-2">
            <label htmlFor={key} className="block text-sm font-medium text-gray-900">
              {field.title || key} 
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="text"
              id={key}
              value={formData[key] || ''}
              onChange={(e) => handleInputChange(key, e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder={field.description || field.title || key}
              required={isRequired}
            />
            {field.description && (
              <p className="text-sm text-gray-600">{field.description}</p>
            )}
          </div>
        );
    }
  };

  const generateFormFromSchema = () => {
    if (!schema.inputSchema || !schema.inputSchema.properties) {
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <AlertCircle className="h-5 w-5 text-yellow-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">No Input Schema</h3>
              <p className="text-sm text-yellow-700 mt-1">
                No input schema available for this actor. You can still execute it with default inputs.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="grid gap-6">
          {Object.entries(schema.inputSchema.properties).map(([key, field]) => 
            renderInputField(key, field)
          )}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            All required fields must be filled
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader className="animate-spin -ml-1 mr-3 h-5 w-5" />
                Executing...
              </>
            ) : (
              <>
                <Play className="-ml-1 mr-3 h-5 w-5" />
                Execute Actor
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Code className="mr-3 h-6 w-6 text-orange-600" />
              {actor.name}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Actor ID: <code className="bg-gray-100 px-1 rounded text-xs">{actor.id}</code>
            </p>
          </div>
          {result && (
            <div className="flex items-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">Execution Complete</span>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 px-6">
          <button
            onClick={() => setActiveTab('form')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'form'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Configuration
          </button>
          <button
            onClick={() => setActiveTab('results')}
            disabled={!result}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'results' && result
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 disabled:text-gray-400 disabled:hover:text-gray-400 disabled:hover:border-transparent'
            }`}
          >
            Results {result && <span className="ml-1 bg-green-100 text-green-800 py-0.5 px-2 rounded-full text-xs">Ready</span>}
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'form' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Actor Configuration</h3>
              <p className="text-sm text-gray-600 mb-6">
                Configure the input parameters for your actor execution.
              </p>
            </div>
            {generateFormFromSchema()}
          </div>
        )}

        {activeTab === 'results' && result && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Execution Results</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Results from your actor execution
                </p>
              </div>
              <button
                onClick={() => {
                  setResult(null);
                  setFormData({});
                  setActiveTab('form');
                }}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Execute Again
              </button>
            </div>
            
            <div className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-100 px-4 py-2 border-b border-gray-200">
                <h4 className="font-medium text-gray-900 text-sm">JSON Output</h4>
              </div>
              <div className="p-4">
                <pre className="text-sm text-gray-800 whitespace-pre-wrap overflow-auto max-h-96 font-mono leading-relaxed">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'results' && !result && (
          <div className="text-center py-12">
            <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No results yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Execute the actor first to see results here.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setActiveTab('form')}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
              >
                Configure Actor
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExecutionResult;