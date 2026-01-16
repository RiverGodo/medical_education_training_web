import * as types from '../types'
import * as DownloadApi from '../../api/my_data_center'
const state = {
  documentList1: [],
  documentList2: [],
  documentList1_state: 'loaded',
  documentList2_state: 'loading',
  gradeList: [],
  count: 0,
  docu1_style:0,
  docu2_style:0
};
const actions = {
  /**
   * 获取我的资料中心列表
   * 
   * @function get_document_list
   * @param  {object} payload { project_id: this.projectId, page_index: this.page.page_index, page_size: this.page.page_size, type: this.tabIndex}
   */
  get_document_list({ commit }, payload) {    
    DownloadApi.getList(payload.type).then(res => {
      if (res.data.res_code == 1) {
        if (payload.type == 'online') {
          commit(types.DOCUMENT_LIST, {
            data: res.data.data.data,
            count: res.data.data.count,
            type: 1,
            num:res.data.data.uncheck_data_num
          });
        }else{
          commit(types.DOCUMENT_LIST, {
            data: res.data.data.data,
            count: res.data.data.count,
            type: 2,
            num:res.data.data.uncheck_data_num
          });
        }
      }
    })
  }
};
const mutations = {
  [types.DOCUMENT_LIST](state, payload) {
    if (payload.type == 1) {
      state.documentList1 = payload.data || []
      state.documentList1_state = 'loaded';
      state.docu1_style = payload.num
    } else {
      state.documentList2 = payload.data || []
      state.documentList2_state = 'loaded';
      state.docu2_style = payload.num
    }
    state.count = payload.count
  }
};
export default {
  state,
  actions,
  mutations
}
