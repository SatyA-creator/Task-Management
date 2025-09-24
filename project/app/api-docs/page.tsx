'use client';

import { useEffect, useState } from 'react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

export default function ApiDocsPage() {
  const [spec, setSpec] = useState(null);

  useEffect(() => {
    // Load the OpenAPI spec from the public directory
    fetch('/docs/openapi.json')
      .then(response => response.json())
      .then(jsonSpec => setSpec(jsonSpec))
      .catch(error => {
        console.error('Failed to load OpenAPI spec:', error);
      });
  }, []);

  if (!spec) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading API Documentation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">TaskFlow API Documentation</h1>
          <p className="mt-2 text-gray-600">
            Interactive API documentation for the TaskFlow task management platform.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <SwaggerUI
          spec={spec}
          deepLinking={true}
          displayOperationId={false}
          defaultModelsExpandDepth={1}
          defaultModelExpandDepth={1}
          defaultModelRendering="example"
          displayRequestDuration={true}
          docExpansion="list"
          filter={true}
          showExtensions={true}
          showCommonExtensions={true}
          supportedSubmitMethods={['get', 'post', 'put', 'delete', 'patch']}
          tryItOutEnabled={true}
        />
      </div>
    </div>
  );
}