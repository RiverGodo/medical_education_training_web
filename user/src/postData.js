import api from './api/config'
export default (url,data) => {
  return api.post(url, {...data, token:  getCookies("met_web_token")}).then((res) => {
    return res.data
  })
}
