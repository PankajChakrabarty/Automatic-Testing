import { useState, useEffect } from 'react';

function App() {
  const [dogImage, setDogImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // IMPORTANT: Ensure this points to 5001
  const API_URL = 'http://localhost:5001/api/dogs/random';

  const fetchDog = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch dog image');
      const json = await response.json();
      setDogImage(json.data.imageUrl);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDog();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Dog API Starter</h1>
      
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {loading && <p>Loading...</p>}

      <div style={{ marginTop: '20px', minHeight: '300px' }}>
        {dogImage && !loading && (
          <img 
            src={dogImage} 
            alt="A random dog" 
            style={{ maxWidth: '100%', borderRadius: '8px' }} 
          />
        )}
      </div>

      <button 
        onClick={fetchDog} 
        disabled={loading}
        style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
      >
        Fetch New Dog
      </button>
    </div>
  );
}

export default App;