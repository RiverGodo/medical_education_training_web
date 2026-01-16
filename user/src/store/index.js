import Vue from 'vue'
import Vuex from 'vuex'
import auth from './modules/auth'
import course from './modules/course'
import menuList from './modules/menu_list'
import download from './modules/download'
import change_id from './modules/change_id'
Vue.use(Vuex)
export default new Vuex.Store({
  modules: {
    auth,
    course,
    menuList,
    download,
    change_id
  },
  plugins: [],
  strict: process.env.NODE_ENV != 'production'
})
