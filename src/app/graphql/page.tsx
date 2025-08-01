"use client";
import { gql, GraphQLClient } from "graphql-request";
import { Suspense, useState } from "react";
import useSWR from "swr";
const client = new GraphQLClient("https://rickandmortyapi.com/graphql");

const getCharacter = gql`
  query Character($id: ID!) {
    character(id: $id) {
      id
      name
      type
      gender
      image
    }
  }
`;

const fetcher = async <T = any,>([query, variables]: [
  any,
  any
]): Promise<T> => {
  // await new Promise((resolve) => setTimeout(resolve, 2000));

  return client.request(query, variables);
};

const GraphQLPage = () => {
  const [numberOfCharacters, setNumberOfCharacters] = useState(1);
  const { data, error, isLoading } = useSWR(
    [getCharacter, { id: numberOfCharacters }],
    fetcher<{ character: any }>,
    { suspense: false, dedupingInterval: 1000 * 60 * 60 } // Enable suspense mode for better loading state handling
  );
  // if (isLoading) return <div>Loading...</div>;
  // if (error) return <div>Error loading data</div>;

  const result = data?.character ?? {};

  return (
    <div>
      <button
        onClick={() => setNumberOfCharacters((prev) => Math.max(prev - 1, 1))}
        style={{ marginRight: "10px" }}
        disabled={numberOfCharacters === 1 || isLoading}
      >
        Previous Character
      </button>
      <button
        onClick={() => setNumberOfCharacters((prev) => prev + 1)}
        disabled={isLoading}
      >
        Load Next Character
      </button>
      {isLoading && <div>Loading character data...</div>}
      <h1>{result?.name}</h1>
      <div>{result?.type}</div>
      <div>{result?.gender}</div>
      <img src={result?.image} alt={result?.name} />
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
