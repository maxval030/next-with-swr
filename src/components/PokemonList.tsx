"use client";

import { fetcher } from "@/commons/helpers/fetch.helper";
import useSWR from "swr";

type Props = {
  onChange: (value: string) => void;
};
const PokemonList = (props: Props) => {
  const { data, error, isLoading } = useSWR(
    "https://pokeapi.co/api/v2/pokemon?limit=100",
    (url) => fetcher(url, 100)
  );

  if (error) return <div>Error loading Pokémon list</div>;
  if (isLoading) return <div>Loading Pokémon list...</div>;

  return (
    <ul>
      {data.results.map((pokemon: { name: string; url: string }) => (
        <li
          key={pokemon.name}
          onClick={() => props.onChange(pokemon.name)}
          style={{ cursor: "pointer", width: "fit-content" }}
        >
          <a>{pokemon.name}</a>
        </li>
      ))}
    </ul>
  );
};

export default PokemonList;
