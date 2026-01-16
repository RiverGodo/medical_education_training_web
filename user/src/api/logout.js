import api from './config'
export function logOut() {
  return api.post('user/logout', {
      from:"web",
      token: getCookies("met_web_token")
  });
}