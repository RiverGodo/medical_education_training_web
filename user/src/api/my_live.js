import api from './config'
export function getMySingleLive() {
    return api.post('live/front/getMySingleLive', {
      live_id: parseInt(getCookies("PRODUCTID")),
      token: getCookies("met_web_token")
    });
  }
  export function getMyLive() {
    return api.post('live/front/getMyLive', {
      product_id: parseInt(getCookies("PRODUCTID")),
      token: getCookies("met_web_token")
    });
  }
  export function getStudentAddress(id) {
    return api.post('live/catalog/getStudentAddress', {
      class_id: id,
      token: getCookies("met_web_token")
    });
  }
  export function liveChangeState(id,state) {
    return api.post('live/front/changeState', {
      live_catalog_id:id,
      token: getCookies("met_web_token"),
      catalog_state:state
    });
  }
  export function liveCheck(id) {
    return api.post('live/front/check', {
      student_live_id:id,
      token: getCookies("met_web_token")
    });
  }
  