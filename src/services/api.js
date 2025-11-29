import axios from "axios";

const axiosClient = axios.create({
  baseURL:'https://692ae8e17615a15ff24e0fd0.mockapi.io',
  timeout:120000,
  headers:{
    'X-Custom-Header': 'foobar'
  },
})

export default axiosClient;