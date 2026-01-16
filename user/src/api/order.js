import api from './config'
export function sendOrder(position) {
  return api.post('order/invoice/apply', {
      token: getCookies("met_web_token"),
      order_id: position.orderid,
      title: position.title?position.title:"个人", 
      type: position.radio, 
      prop: position.dealtype, 
      taxpayer_number: position.taxpayer_number, 
      consignee: position.consignee, 
      phone: position.phone, 
      address_detail: position.address_detail,
      address_code: JSON.stringify(position.selectedOptions2),
      email:position.email
  });
}
export function getCity() {
  return api.post('order/region/get_list',{
      token: getCookies("met_web_token")
  });
}
export function getOrderDetail(id) {
  return api.post('order/invoice/get_detail',{
      token: getCookies("met_web_token"),
      order_id: id
  });
}
  