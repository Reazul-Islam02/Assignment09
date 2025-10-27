import { ErrorBoundary as RebErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h2>
        <p className="text-gray-100 mb-4">{error?.message || "We're having trouble loading this page."}</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={resetErrorBoundary}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Try Again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
}

const ErrorBoundary = ({ children }) => {
  return (
    <RebErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, info) => console.error('Error caught by boundary:', error, info)}
    >
      {children}
    </RebErrorBoundary>
  );
};

export default ErrorBoundary;