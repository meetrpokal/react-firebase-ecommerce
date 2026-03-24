import { useState } from 'react';
import { addProductsToFirestore } from '../../utils/addProducts';

const SeedDataPage = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAddProducts = async () => {
    setLoading(true);
    const res = await addProductsToFirestore();
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-pink-500">
          📦 Seed Database
        </h1>

        <p className="text-gray-600 text-center mb-6">
          Click the button below to add 15 test products to your Firestore database.
        </p>

        {result && (
          <div className={`p-4 rounded-lg mb-6 ${result.success ? 'bg-green-100 border-l-4 border-green-500' : 'bg-red-100 border-l-4 border-red-500'}`}>
            {result.success ? (
              <div>
                <p className="font-bold text-green-700">✅ Success!</p>
                <p className="text-green-600">Added {result.count} products</p>
              </div>
            ) : (
              <div>
                <p className="font-bold text-red-700">❌ Error</p>
                <p className="text-red-600">{result.error}</p>
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleAddProducts}
          disabled={loading}
          className={`w-full py-3 rounded-lg font-bold text-white transition ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-pink-500 hover:bg-pink-600 cursor-pointer'
          }`}
        >
          {loading ? '⏳ Adding Products...' : '➕ Add 15 Products'}
        </button>

        <p className="text-sm text-gray-500 text-center mt-6">
          ⚠️ Warning: This will add products to your Firestore. You can delete them later if needed.
        </p>

        <p className="text-xs text-gray-400 text-center mt-4">
          After adding products, you can delete this page route from App.jsx
        </p>
      </div>
    </div>
  );
};

export default SeedDataPage;
