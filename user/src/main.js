import Vue from 'vue'
import App from './App'
import router from './router'
import ElementUI from 'element-ui'
import store from '../src/store/index.js'
import echarts from 'echarts'
import configs from './configs'
Vue.use(ElementUI);
Vue.prototype.$echarts = echarts 
import 'element-ui/lib/theme-chalk/index.css'
import 'view-design/dist/styles/iview.css';
import { Timeline, TimelineItem } from 'view-design';
import postData from './postData'
Vue.component('Timeline', Timeline);
Vue.component('TimelineItem', TimelineItem);
Vue.config.productionTip = false
Vue.prototype.$config = configs
global.PostData = postData
/* eslint-disable no-new */

/**
 *@class[Vue]
 */
new Vue({
  el: '#app',
  router,
  store,
  components: {
    App
  },
  template: '<App/>'
})
