import api from './config'
export function getEvaluateByProduct(product_id, curriculum_id) {
  return api.post('product/getEvaluateByProduct', { product_id, curriculum_id, token: getCookies("met_web_token") });
}
export function studentTermReject(id) {
  return api.post('product/curriculum_offline/student_term_reject',{
    term_id:id,
    token: getCookies("met_web_token")
  })
}
export function studentTermAccept(id) {
  return api.post('product/curriculum_offline/student_term_accept',{
    term_id:id,
    token: getCookies("met_web_token")
  })
}
export function offlineHomework(params) {
  return api.post('product/curriculum_offline/front_homework_get_list',{
    product_id : getCookies('PRODUCTID'),
    token: getCookies("met_web_token")
  })
}
