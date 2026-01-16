import * as types from '../types'
const state = {
  productx_id:0
}
const actions = {
  changeProductx({commit},payload){
    console.log('changeProductx');
    commit(types.CHANGE_PROID,payload)
  }
}
const mutations = {
  [types.CHANGE_PROID](state, payload) {
    state.productx_id = payload;
  },
}
export default {
    state,
    actions,
    mutations
  }