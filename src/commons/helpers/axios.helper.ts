import axios from "axios";

const axiosFunction = (url: string) => {
  return axios.get(url).then((res) => res.data);
};

export { axiosFunction };
