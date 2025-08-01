import { useState } from 'react';
import ApiKeyInput from './components/ApiKeyInput';
import ActorSelector from './components/ActorSelector';
import SchemaForm from './components/SchemaForm';
import ExecutionResult from './components/ExecutionResult';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [selectedActor, setSelectedActor] = useState(null);
  const [actorSchema, setActorSchema] = useState(null);
  const [executionResult, setExecutionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleApiKeySubmit = (key) => {
    setApiKey(key);
    setSelectedActor(null);
    setActorSchema(null);
    setExecutionResult(null);
    setError('');
  };

  const handleActorSelect = (actor) => {
    setSelectedActor(actor);
    setActorSchema(null);
    setExecutionResult(null);
    setError('');
  };

  const handleSchemaLoaded = (schema) => {
    setActorSchema(schema);
    setError('');
  };

  const handleExecutionComplete = (result) => {
    setExecutionResult(result);
    setLoading(false);
    setError('');
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Apify Integration Developer
          </h1>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {!apiKey ? (
            <ApiKeyInput onSubmit={handleApiKeySubmit} onError={handleError} />
          ) : (
            <div className="space-y-6">
              <ActorSelector 
                apiKey={apiKey}
                onActorSelect={handleActorSelect}
                onError={handleError}
              />
              
              {selectedActor && (
                <SchemaForm 
                  apiKey={apiKey}
                  actor={selectedActor}
                  onSchemaLoaded={handleSchemaLoaded}
                  onError={handleError}
                />
              )}
              
              {actorSchema && (
                <ExecutionResult 
                  apiKey={apiKey}
                  actor={selectedActor}
                  schema={actorSchema}
                  onExecutionComplete={handleExecutionComplete}
                  onError={handleError}
                  loading={loading}
                  setLoading={setLoading}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;