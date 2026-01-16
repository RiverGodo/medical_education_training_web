import api from './config'
/**
 * 获取我的作业列表
 * 
 * @function getList
 * @param  {number} project_id {项目ID}
 */
export function getList() {
  return api.post('product/homework/getStudentHomeWorkList', {
    product_id: parseInt(getCookies("PRODUCTID")),
    token: getCookies("met_web_token")
  });
}
export function withdrawHomework(id) {
  return api.post('product/homework/withdrawHomework', {
    student_homework_answer_id: id,
    token: getCookies("met_web_token")
  });
}
