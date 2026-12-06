// without memo

import { useState } from "react";

const products = [
  "iPhone",
  "Samsung",
  "OnePlus",
  "Realme",
  "Redmi"
];

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  console.log("Component rendered");

  // Filtering happens on every render
  const filteredProducts = products.filter(product =>
    product.toLowerCase().includes(search.toLowerCase())
  );

  console.log("Filtering products...");

  return (
    <>
      <h2>Search Products</h2>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search product..."
      />

      <h3>Products:</h3>

      {filteredProducts.map(product => (
        <p key={product}>{product}</p>
      ))}

      <hr />

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>
    </>
  );
}

export default App;

// when click on btn, product filtering has nothing to do with click btn, still it executed every time. solution useMemo

// -------------------------------------------------------------------


// with memo

import { useState, useMemo } from "react";

const products = [
  "iPhone",
  "Samsung",
  "OnePlus",
  "Realme",
  "Redmi"
];

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");

    return products.filter(product =>
      product.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <h2>Search Products</h2>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search product..."
      />

      <h3>Products:</h3>

      {filteredProducts.map(product => (
        <p key={product}>{product}</p>
      ))}

      <hr />

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>
    </>
  );
}

export default App

// now only when we use input box then only filtering executed, click btn will not executed filtering function