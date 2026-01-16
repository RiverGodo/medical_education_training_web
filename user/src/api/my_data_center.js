import api from './config'
/**
 * 获取我的资料中心列表
 * 
 * @function getList
 * @param  {number} project_id {项目ID}
 * @param  {number} page_index {当前页数}
 * @param  {number} page_size  {总页数}
 * @param  {string} type       {(0=公共资料|1=课程资料)}
 */
export function getList(type) {
  return api.post('product/data/getMyselfData', {
    product_id:parseInt(getCookies("PRODUCTID")),
    token: getCookies("met_web_token"),
    type:type?type:'online'
  });
}