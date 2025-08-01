export const fetcher = (url: string, num: number) => {
  return fetch(url).then((res) => res.json());
};
