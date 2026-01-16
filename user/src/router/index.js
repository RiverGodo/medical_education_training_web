import Vue from 'vue'
import VueRouter from 'vue-router'

const UCENTER = r => require.ensure([], () => r(require('@/views/user_center/user_center')), 'user_center')
const Personalinfo = r => require.ensure([], () => r(require('@/views/user_center/Personalinfo')), 'Personalinfo')
const REDEMPTIONCODE = r => require.ensure([], () => r(require('@/views/user_center/RedemptionCode')), 'RedemptionCode')
const MYSTARTS = r => require.ensure([], () => r(require('@/views/public_user_center/MyStarts')), 'MyStarts')
const MyCourses = r => require.ensure([], () => r(require('@/views/public_user_center/MyCourses')), 'MyCourses')
const HONEWORK = r => require.ensure([], () => r(require('@/views/public_user_center/MyTaskAndHomework')), 'MyTaskAndHomework')
const DISCUSS = r => require.ensure([], () => r(require('@/views/public_user_center/MyDiscuss')), 'MyDiscuss')
const SCORE = r => require.ensure([], () => r(require('@/views/public_user_center/MyScore')), 'MyScore')
const MyMessage = r => require.ensure([], () => r(require('@/views/public_user_center/MyMessage')), 'MyMessage')
const MYORDERS = r => require.ensure([], () => r(require('@/views/user_center/MyOrders')), 'MyOrders')
const SINGLELIVE = r => require.ensure([], () => r(require('@/views/public_user_center/SingleLive')), 'SingleLive')
const TRAININGSCORE = r => require.ensure([], () => r(require('@/views/public_user_center/TrainingScore')), 'TrainingScore')

Vue.use(VueRouter)

export default new VueRouter({
  routes: [{
    path: '/', // 个人中心 
    name: 'home',
    component: UCENTER,
    children: [{
        path: "",
        redirect: "/personal-info"
      },
      {
        path: "personal-info", // 我的资料
        name:"personal-info",
        component: Personalinfo,
      }, 
      {
        path:'my-orders', // 我的订单
        name:'my-orders',
        component: MYORDERS
      },
      {
        path: "/redemption-code", // 我的兑换
        name:"redemption-code",
        component: REDEMPTIONCODE
      }
    ]
  }, 
  {
    path: "/message", // 通知、私信
    name: "message",
    component: MyMessage
  },
  {
    path: "/singleLive", // 直播课
    name: "singleLive",
    component: SINGLELIVE
  },
  {
    path: "/my-starts", // 我的培训
    component: MYSTARTS,
    children: [{
        path: "/my-starts",
        redirect: "/my-starts/course"
      },
      {
        path: "course", // 线上培训
        name:"course",
        component: MyCourses
      },
      {
        path: 'homework', // 线下集中
        name: "taskAndHomework", 
        component: HONEWORK
      },
      {
        path: "discuss", // 在线直播
        name: "discuss",
        component: DISCUSS
      },
      {
        path: "score", // 荣誉证书
        name: "score",
        component: SCORE
      },
      {
        path: "trainingScore", // 培训评价 
        name: "trainingScore",
        component: TRAININGSCORE
      },
    ]
  }
]
})
