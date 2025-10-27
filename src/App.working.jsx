import TestComponent from "./components/TestComponent";

function App() {
  console.log('Rendering minimal App test component');
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 bg-white rounded shadow text-center">
        <h1 className="text-2xl font-bold mb-2">App test component rendered</h1>
        <p className="text-sm text-gray-600"></p>
        <TestComponent />
      </div>
    </div>
  );
}

export default App;