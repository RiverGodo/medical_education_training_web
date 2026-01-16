import api from './config'
export function getMessageListWeb(val) {
  return api.post('platform/message/getMessageListWeb',{
    token: getCookies("met_web_token"),
    organization_id: +localStorage.getItem('MechanismIds'),
    page_num: val ? val : 1,
    page_size:10
  })
}
export function modifyMessageSeeState(msgid){
  return api.post('platform/message/modifyMessageSeeState',{
    token: getCookies("met_web_token"),
    msg_id: msgid,
  })
}
export function getPMsgListWeb(val) {
  return api.post('pmsg/getPMsgListWeb',{
    token: getCookies("met_web_token"),
    page_num: val ? val : 1,
    page_size:10
  })
}
export function modifySeeState(msgid){
  return api.post('pmsg/modifySeeState',{
    token: getCookies("met_web_token"),
    msg_id: msgid,
  })
}
