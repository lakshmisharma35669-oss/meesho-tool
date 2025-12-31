import React, { useState } from 'react';

function App() {
  const [product, setProduct] = useState('');
  const [data, setData] = useState(null);

  const checkProduct = async () => {
    // Note: Yahan baad mein hum Railway ka link daalenge
    const response = await fetch(`http://localhost:5000/api/trends?keyword=${product}`);
    const result = await response.json();
    setData(result);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>Meesho Trend Analyzer</h1>
      <input 
        type="text" 
        placeholder="Enter Product Name (e.g. Saree)" 
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        style={{ padding: '10px', width: '250px' }}
      />
      <button onClick={checkProduct} style={{ padding: '10px 20px', marginLeft: '10px' }}>
        Analyze Now
      </button>

      {data && (
        <div style={{ marginTop: '30px', border: '1px solid #ddd', padding: '20px' }}>
          <h3>Results for: {product}</h3>
          <p>Check the console for full trend data or visit IndiaMART for sourcing.</p>
          <a href={`https://dir.indiamart.com/search.mp?ss=${product}`} target="_blank">
            Find Wholesale Suppliers
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
