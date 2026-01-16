import api from './config'
/**
 * 获取我的线上课程列表
 * 
 * @function getOfflineList
 * @param  {number} project_id {项目ID}
 */
export function getOfflineList() {
  return api.post('product/curriculum_offline/front_get_list', {
    product_id: parseInt(getCookies("PRODUCTID")),
    token: getCookies("met_web_token")
  });
}
/**
 * 获取提高班列表
 * 
 * @function get_my_advance_list
 */
export function get_my_advance_list() {
  return api.post('curriculum_online/getCatalogList', {
    token: getCookies("met_web_token"),
    product_id:parseInt(getCookies("PRODUCTID"))
  })
}
export function getUserCurrim() {
  return api.post('product/product/getProductListForMyself',{
    token:getCookies("met_web_token"),
    from: 'PC',
    organization_id: +localStorage.getItem("MechanismIds")
  });
}
export function sendHomeWork(id,text,url){
  return api.post('product/homework/submitHomework',{
    token:getCookies("met_web_token"),
    id: id,
    answer: text,
    attachment_url: JSON.stringify(url)
  })
}
export function sendOfflineHomeWork(id,text,url){
  return api.post('product/homework/submitUnderLineHomework',{
    token:getCookies("met_web_token"),
    id: id,
    answer: text,
    attachment_url: JSON.stringify(url)
  })
}
export function myProductDetail() {
  return api.post('product/product/get_student_product_detail',{
    token:getCookies("met_web_token"),
    product_id:parseInt(getCookies("PRODUCTID"))
  })
}
export function myLiveDetail() {
  return api.post('product/product/get_student_live_detail',{
    token:getCookies("met_web_token"),
    live_id:parseInt(getCookies("PRODUCTID"))
  })
}