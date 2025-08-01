"use client";
import { gql, GraphQLClient } from "graphql-request";
import { Suspense, useState, useCallback, useMemo, memo } from "react";
import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
const client = new GraphQLClient("https://rickandmortyapi.com/graphql");

const getCharacters = gql`
  query Characters($page: Int!) {
    characters(page: $page) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        type
        gender
        image
        status
        species
      }
    }
  }
`;

const fetcher = async ([query, variables]: [any, any]): Promise<any> => {
  console.log("Fetching data for page:", variables?.page);
  return client.request(query, variables);
};

// Memoized Character Card Component for better performance
const CharacterCard = memo(({ character }: { character: any }) => {
  const handleMouseOver = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "translateY(-4px)";
    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
  }, []);

  const handleMouseOut = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
  }, []);

  const handleImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      e.currentTarget.style.opacity = "1";
    },
    []
  );

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        backgroundColor: "#ffffff",
        color: "black",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        willChange: "transform, box-shadow", // Optimize animations
      }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "200px",
          marginBottom: "10px",
        }}
      >
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          decoding="async" // Improve image loading performance
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "4px",
            opacity: 0,
            transition: "opacity 0.3s ease",
          }}
          onLoad={handleImageLoad}
        />
      </div>
      <h1 style={{ margin: "0 0 8px 0", fontSize: "1.2rem" }}>
        {character.name}
      </h1>
      <div style={{ fontSize: "0.9rem", color: "#666" }}>{character.type}</div>
      <div style={{ fontSize: "0.9rem", color: "#666" }}>
        {character.status}
      </div>
    </div>
  );
});

const GraphQLPage = () => {
  const { data, error, setSize, isValidating, isLoading } = useSWRInfinite(
    (index) => [getCharacters, { page: index + 1 }],
    fetcher,
    {
      suspense: false,
      dedupingInterval: 1000 * 60 * 5, // Reduced from 1 hour to 5 minutes
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      // Add these additional optimizations:
    }
  );

  // Memoize flattened result to avoid recalculation on every render
  const result = useMemo(
    () => data?.map((page) => page.characters.results).flat() ?? [],
    [data]
  );

  // Memoize load more handler
  const handleLoadMore = useCallback(
    (next: number) => {
      setSize((prev) => prev + 1);
    },
    [setSize]
  );

  // Memoize total count to avoid accessing nested data repeatedly
  const totalCount = useMemo(
    () => data?.[0]?.characters?.info?.count || 0,
    [data]
  );

  return (
    <div
      style={{
        backgroundColor: "#f0f4f8",
        contain: "layout style paint", // CSS containment for better performance
      }}
    >
      <div style={{ padding: "0 20px", height: "100vh", overflowY: "auto" }}>
        <div
          style={{
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: "bold",
            position: "sticky",
            top: "0",
            backgroundColor: "#ffffff",
            padding: "15px 20px",
            borderRadius: "0 0 8px 8px",
            border: "2px solid #e2e8f0",
            borderTop: "none",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            zIndex: 1000,
            backdropFilter: "blur(10px)",
            color: "black",
            margin: "0 -20px 20px -20px",
          }}
        >
          Current: {result.length} / Total: {totalCount}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
            contentVisibility: "auto", // Improve rendering performance
          }}
        >
          {result.map((character: any) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
        {isValidating && (
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              color: "black",
              fontSize: "16px",
            }}
          >
            Loading more characters...
          </div>
        )}
        <div>
          <button
            onClick={() => handleLoadMore(data?.[0].characters?.info?.next)}
            disabled={isLoading || isValidating}
            style={{
              width: "100%",
              height: "50px",
              margin: "20px 0",
              padding: "10px 20px",
              backgroundColor: isLoading || isValidating ? "#ccc" : "#0070f3",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: isLoading || isValidating ? "not-allowed" : "pointer",
              fontWeight: "bold",
              fontSize: "16px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              transition: "background 0.2s, transform 0.1s",
              opacity: isLoading || isValidating ? 0.6 : 1,
            }}
            onMouseOver={(e) => {
              if (!isLoading && !isValidating) {
                e.currentTarget.style.backgroundColor = "#005bb5";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseOut={(e) => {
              if (!isLoading && !isValidating) {
                e.currentTarget.style.backgroundColor = "#0070f3";
                e.currentTarget.style.transform = "translateY(0)";
              }
            }}
          >
            {isLoading || isValidating ? "Loading..." : "Load Next Characters"}
          </button>
        </div>
      </div>
    </div>
  );
};

const MainPage = () => {
  return (
    <div>
      <Suspense fallback={<div>loading...</div>}>
        <GraphQLPage />
      </Suspense>
    </div>
  );
};
export default MainPage;
