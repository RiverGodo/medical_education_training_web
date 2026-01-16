import api from './config'
//产品评分
export function scoreTask(id,score,coments) {
  return api.post('product/front/score', {
    token: getCookies("met_web_token"),
    product_id: parseInt(id),
    scores:score,
    comment:coments
  });
}
//获取产品评分
export function getProdcutScore(id) {
  return api.post('product/front/getProdcutScore', {
    token: getCookies("met_web_token"),
    product_id: parseInt(id)
  });
}
//课评分
export function getScore(id,score,comments) {
  return api.post('product/curriculum_online/score', {
    token: getCookies("met_web_token"),
    curriculum_online_id: id,
    scores:score,
    comment:comments
  });
}
