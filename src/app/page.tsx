"use client";

import useSWR from "swr";
import { useState } from "react";
import PokemonList from "@/components/PokemonList";
import { fetcher } from "@/commons/helpers/fetch.helper";

export default function Home() {
  const [namePokemon, setNamePokemon] = useState("ditto");

  const { data, error, isLoading } = useSWR(
    [`https://pokeapi.co/api/v2/pokemon/${namePokemon}`, 500],
    ([url, num]) => fetcher(url, num)
    // { refreshInterval: 1000 }
  );

  const handleChange = (name: string) => {
    setNamePokemon(name);
  };

  if (error) return <div>Error loading data</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      <div>
        <h1>{data.name}</h1>
      </div>
      <div>
        <PokemonList onChange={handleChange} />
      </div>
    </>
  );
}
