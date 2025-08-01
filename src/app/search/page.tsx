"use client";
import React from "react";
import useSWR from "swr";

// Add some delay here.
const fetcher = (url: string) =>
  Promise.all([fetch(url), new Promise((res) => setTimeout(res, 600))]).then(
    ([res]) => res.json()
  );

export default function App() {
  const [keepPreviousData, setKeepPreviousData] = React.useState(false);
  const [search, setSearch] = React.useState("Laptop");

  // `keepPreviousData` is a SWR 2.0 beta feature.
  // Check https://github.com/vercel/swr/releases/tag/2.0.0-beta.1
  // for more details.

  const { data, isLoading } = useSWR(
    `https://dummyjson.com/products/search?q=${search}`,
    fetcher,
    {
      keepPreviousData,
    }
  );

  return (
    <div>
      <h1>SWR Search Example</h1>
      <div className="search-container">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Products..."
          autoFocus
        />
        <label>
          <input
            type="checkbox"
            checked={keepPreviousData}
            onChange={(e) => setKeepPreviousData(e.target.checked)}
          />{" "}
          Keep Previous Data
        </label>
      </div>
      {isLoading && <div className="loading">Loading...</div>}
      <div className={isLoading ? "loading" : ""}>
        {data
          ? data.products.map((item: any) => {
              return (
                <div className="item" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
}
