"use client";

import useSWR from "swr";
import { useState } from "react";
import PokemonList from "@/components/PokemonList";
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
        <h1>{data.name}</h1>
        <div>
          <img
            src={data.sprites.front_default}
            alt={data.name}
            width={200}
            height={200}
            loading="lazy"
          />
        </div>
        {/* <Image
          src={data?.sprites?.front_default}
          alt={data?.name}
          width={200}
          height={200}
        /> */}
      </div>
      <div>
        <PokemonList onChange={handleChange} />
      </div>
    </>
  );
}
