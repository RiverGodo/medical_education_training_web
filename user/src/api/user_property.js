import api from './config'
/**
 * 获取用户荣誉证书
 * 
 * @function getUserHonours
 */
export function getUserHonours(product_id) {
  return api.post('product/get_honours', {
    token: getCookies("met_web_token"),
    product_id:parseInt(getCookies("PRODUCTID"))
  });
}
/**
 * 领取用户荣誉证书
 * 
 * @function getUserHonours
 */
export function applyMail(form) {
  return api.post('product/apply_mail', {
    token: getCookies("met_web_token"),
    product_id: parseInt(form.product_id),
    honour_id: form.houner_id,
    consignee: form.name,
    phone: form.phone,
    address_code: JSON.stringify(form.city_code),
    address_detail: form.cite_desc
  });
}


