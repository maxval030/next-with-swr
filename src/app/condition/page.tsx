"use client";
import { axiosFunction } from "@/commons/helpers/axios.helper";
import useSWR from "swr";
const shouldFetch = false;
const ConditionSWRPage = () => {
  const { data, error, isLoading } = useSWR(
    () => {
      if (!shouldFetch) {
        return null; // Prevent fetching if shouldFetch is false
      }
      return { url: `https://pokeapi.co/api/v2/pokemon/ditto` };
    },
    ({ url }) => axiosFunction(url)
    // { refreshInterval: 1000 }
  );
  return (
    <div>
      <h1>{data?.name}</h1>
    </div>
  );
};
export default ConditionSWRPage;
