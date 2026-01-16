import api from './config'
/**
 * 登录
 * 
 * @function login
 * @param  {number} phone {手机号}
 * @param  {string} pwd   {密码}
 */
export function login(phone, pwd) {
  // return api.post('user/login', { username: phone, pwd: pwd, from:'web' ,is_debug:1});
  return api.post('user/login', {
    username: phone,
    pwd: pwd,
    from: 'web',
    origin: "九划医疗官网"
  });
}
/**
 * 手机号注册
 * 
 * @function regist
 * @param  {number} phone   {手机号}
 * @param  {string} pwd     {密码}
 * @param  {type} sms     {description}
 * @param  {string} referer {分站来源}
 */
export function regist(phone, pwd, sms, referer) {
  return api.post('user/regist', {
    phone: phone,
    pwd: pwd,
    organization_id: +localStorage.getItem('MechanismIds'),
    sms_code: sms,
    origin: "九划医疗官网",
    referer: referer
  });
}
export function logout() {
  return api.post('user/logout', {});
}
export function user_info() {
  return api.post('user/getUsreDetail', {
    token:getCookies("met_web_token"),
    organization_id: +localStorage.getItem('MechanismIds'),
  });
}
