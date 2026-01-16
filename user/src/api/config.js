import axios from 'axios';
import url from '../../url/url'
var api = axios.create({
  baseURL: url,
  withCredentials: true,
  timeout: 50000
});
export default api;
