"use client";

import useSWR, { preload } from "swr";
import { useState } from "react";
import { axiosFunction } from "@/commons/helpers/axios.helper";

export default function withAxios() {
  const [namePokemon, setNamePokemon] = useState("ditto");

  const { data, error, isLoading } = useSWR(
    { url: `https://pokeapi.co/api/v2/pokemon/${namePokemon}` },
    ({ url }) => axiosFunction(url)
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
        <h1>Pre Fetch{data.name}</h1>
        <div>
          <img
            src={data.sprites.front_default}
            alt={data.name}
            width={200}
            height={200}
            loading="lazy"
          />
        </div>
      </div>
      <div>
        <PokemonList onChange={handleChange} />
      </div>

    </>
  );
}

type Props = {
  onChange: (value: string) => void;
};
const PokemonList = (props: Props) => {
  const { data, error, isLoading } = useSWR(
    "https://pokeapi.co/api/v2/pokemon?limit=100",
    (url) => axiosFunction(url)
  );

  if (error) return <div>Error loading Pokémon list</div>;
  if (isLoading) return <div>Loading Pokémon list...</div>;

  const onHover = (name: string) => {
    console.log("Preloading data for:", name);
    preload({ url: `https://pokeapi.co/api/v2/pokemon/${name}` }, ({ url }) =>
      axiosFunction(url)
    );
  };
  //   const onHover = () => {
  //     console.log("Preloading data for:", name);
  //     // preload({ url: `https://pokeapi.co/api/v2/pokemon/${name}` }, ({ url }) =>
  //     //   axiosFunction(url)
  //     // );
  //   };

  return (
    <ul style={{ maxHeight: "500px", overflowY: "auto" }}>
      {data.results.map((pokemon: { name: string; url: string }) => (
        <li
          key={pokemon.name}
          style={{
            cursor: "pointer",
            width: "fit-content",
            margin: "8px !important",
          }}
        >
          <div
            onMouseOver={() => {
              onHover(pokemon.name);
            }}
            onMouseOut={() => {}}
            onClick={() => props.onChange(pokemon.name)}
          >
            {pokemon.name}
          </div>
        </li>
      ))}
    </ul>
  );
};
