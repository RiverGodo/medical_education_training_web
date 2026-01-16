import * as types from '../types'
import * as AuthApi from '../../api/user'
const state = {
  //用户个人信息
  userInfo: null,
  //学生信息
  student_info: null,
  //课程是否购买
  allBuy:null,
  newMsg:0
}
const getters = {
  isLogin: state => {
    if (state.userInfo) {
      window.localStorage.setItem('isLogin', 1)
    }
    return state.userInfo ? true : false;
  }
}
const actions = {
  /**
   * 获取用户信息
   * 
   * @function getUserInfo
   */
  getUserInfo({ commit }) {
    AuthApi.user_info().then(res => {
      if (res.data.res_code === 1) {
        commit(types.USER_INFO, { data: res.data.data });
      } else {
        commit(types.USER_INFO, { data: null });
      }
    }).catch(error => {
      commit(types.USER_INFO, { data: null });
    });
  },
  /**
   * 清除用户信息
   * 
   * @function clearUserInfo
   */
  clearUserInfo({ commit }) {
    commit(types.LOGOUT_SUCCESS);
  },
  userIsBuy({ commit },payload) {
    commit(types.USER_ISBUY,payload);
  },
  changeNews({commit,state}){
    commit(types.NEWS_MSG, state.newMsg)
  }
}
const mutations = {
  [types.USER_INFO](state, payload) {
    if (payload.data) {
      state.newMsg = payload.data.new_msg
      state.userInfo = payload.data;
    }
  },
  [types.LOGOUT_SUCCESS](state) {
    state.userInfo = null;
  },
  [types.SET_HEADER_TYPE](state, payload) {
    state.headerType = payload.data;
  },
  [types.USER_ISBUY](state, payload){
    state.allBuy = payload
  },
  [types.NEWS_MSG](state, payload){
    if (payload != 0) {
      state.newMsg = payload - 1
    }
  }
}
export default {
  state,
  actions,
  mutations,
  getters
}
