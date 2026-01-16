import * as types from '../types'
import * as CurriculumAPIs from '../../api/my_curriculum'
import _groupBy from 'lodash/groupBy';
import _map from 'lodash/map';
import _sortBy from 'lodash/sortBy';
const state = {
  // 用户项目列表状态 loading loaded error
  projects_state: 'loaded',
  // 用户当前项目ID
  currentProjectID: 1,
  // 用户任务列表
  tasks: [],
  // 用户任务列表状态 loading loaded error
  tasks_state: 'loaded',
  // 用户作业列表
  homeworks: [],
  // 用户作业列表状态 loading loaded error
  homeworks_state: 'loaded',
  // 线上课程列表
  online_courses: [],
  // 线下课程列表
  offline_courses: [],
  // 线下课程列表状态 loading loaded error
  offline_courses_state: 'loaded',
  // 研讨列表
  discussions: [],
  // 研讨列表状态 loading loaded error
  discussions_state: 'loaded',
  // 用户学习进度，最后课程
  lastCourse: [],
  // 系统消息列表
  systemMessages: [],
  // 系统消息列表状态 loading loaded error
  systemMessages_state: 'loaded',
  // 当前联系人ID
  currentContactID: -1,
  // 当前消息列表
  privateMessages: [],
  systemMessageUnreadNum: 0,
  privateMessageUnreadNum: 0,
  // 提高班列表
  get_my_advance_list: [],
  currentProductID: '',
  productId:'',
  isbuy:true,
  isHouner:false,
  currId:''
}
const getters = {
  // 系统通知未读数量
  systemMessageUnreadNum: state => {
    return state.systemMessageUnreadNum;
  },
  // 私信未读数量
  privateMessageUnreadNum: state => {
    return state.privateMessageUnreadNum;
  },
  // 总未读数量
  unreadNum: (state, getters) => {
    return getters.systemMessageUnreadNum + getters.privateMessageUnreadNum;
  }
}
const actions = {
  // 获取线下课列表
  queryOfflineCourseList({
    commit
  }, project_id) {
    if (state.isbuy == true) {
      CurriculumAPIs.getOfflineList(project_id).then(res => {
        if (res.data.res_code == 1) {
          commit(types.QUERY_OFFLINE_COURSE_LIST, {
            data: res.data.data,
            state: 'loaded'
          });
        } else {
          commit(types.QUERY_OFFLINE_COURSE_LIST, {
            data: [],
            state: 'error'
          });
        }
      }).catch(error => {
        commit(types.QUERY_OFFLINE_COURSE_LIST, {
          data: [],
          state: 'error'
        });
      });
    }else{
      commit(types.QUERY_OFFLINE_COURSE_LIST, {
        data: [],
        state: 'error'
      });
    }
  },
  setUploadFile({ commit }, payload) {
    commit(types.SET_UPLOAD_FILE, payload);
  },
  changeProductId({ commit },pro_id){
    commit(types.CHANGE_PRODUCTID,pro_id);
  },
  changeofflineCourses({ commit },payload){
    commit(types.CHANGE_OFFLINE,payload)
  },
  changeGotoSchool({ commit },payload){
    commit(types.GOTO_SCHOOL,payload)
  }
}
const mutations = {
  [types.QUERY_OFFLINE_COURSE_LIST](state, payload) {
    state.offline_courses_state = payload.state;
    state.offline_courses = {
      list: payload.data.curriculum_offlines,
      recount: payload.data.all_term_uncheck_num
    }
  },
  [types.SET_UPLOAD_FILE](state, payload) {
    switch (payload.router) {
      case 'homework':
        var a = state.homeworks.find(item => item.task_id == payload.row.task_id);
        // 上传一个文件状态改成已上传
        a.state = 2;
        // 当没有上传文件时改变状态为未上传;
        if (payload.isNone) {
          a.state = 1;
        }
        state.homeworks = state.homeworks;
        break;
      case 'task':
        var a = state.tasks.find(item => item.task_id == payload.row.task_id);
        // 上传一个文件状态改成已上传
        a.state = 2;
        // 当没有上传文件时改变状态为未上传;
        if (payload.isNone) {
          a.state = 1;
        }
        state.tasks = state.tasks;
        break;
    }
  },
  [types.CHANGE_PRODUCTID](state,payload){
    state.productId = payload
  },
  [types.CHANGE_OFFLINE](state,payload){
    for (let i = 0; i < state.offline_courses.list.length; i++) {
      for (let p = 0; p < state.offline_courses.list[i].terms.length; p++) {
        if (state.offline_courses.list[i].terms[p].id == payload) {
          state.offline_courses.list[i].terms[p].enroll_state = -1
          break;
        }
      }
    }
  },
  [types.GOTO_SCHOOL](state,payload){    
    for (let i = 0; i < state.offline_courses.list.length; i++) {
      for (let p = 0; p < state.offline_courses.list[i].terms.length; p++) {
        if (state.offline_courses.list[i].terms[p].id == payload) {
          state.offline_courses.list[i].terms[p].enroll_state = 1
          break;
        }
      }
    }
  }
}
export default {
  state,
  actions,
  mutations,
  getters
}
/**
 *  
 * 上传前 -> 按钮正常
 *  
 * 上传之后 -> 按钮变灰
 *  
 * 重新上传 -> 按钮变灰
 * 
 */
