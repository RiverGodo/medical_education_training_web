'use strict';

const Controller = require('egg').Controller;
let getDomain = (ctx) => {
  if(ctx.request.header.host.indexOf('learn.alliancebrh.com') === 0) return 'alliancebrh'
  if(ctx.request.header.host.indexOf('learn2.alliancebrh.com') === 0) return 'hc'
  let subDomain = ctx.request.header.host.split('.')
  return (subDomain[0] == 'localhost:3001' || subDomain[0] == '192') ? 'z2yy' : subDomain[0]
}
const COOKIES_OPTION = () => {
  return {
    expires: new Date(Date.now() + 1000 * 3600 * 24),
    httpOnly: false,
  }
}
const GET_USER_INFO = async (ctx) => {
  let userInfo = ""
  if (ctx.cookies.get(ctx.app.config.tokenName)) {
    userInfo = await ctx.service.chatRoom.getUserInfo(ctx.cookies.get(ctx.app.config.tokenName));
  }
  return userInfo
}
class HomeController extends Controller {
  async error404() {
    let env = this.app.config.env
    await this.ctx.render('error/404-error', { env })
  }
  async errorStop() {
    let env = this.app.config.env
    await this.ctx.render('error/stop-error', { env })
  }
  async home() {
    let domain = getDomain(this.ctx)
    let getMechanismData = await this.ctx.service.api.curlPost("user/getDomainInfo", { domain })
    let organizationId = getMechanismData ? getMechanismData.data.id : null
    this.ctx.cookies.set("MechanismId", organizationId, COOKIES_OPTION())
    let swiper = await this.ctx.service.api.curlPost("platform/banner/getBannerListWeb", {
      domain,
      position: 1,
      from: 'PC'
    })
    let openClassList = await this.ctx.service.api.curlPost("product/student_open/front_get_list", {
      page_size: 999,
      organization_id: +organizationId,
      page_num: 1
    })
    let recommendList = await this.ctx.service.api.curlPost("product/getRecommendListWeb", {
      type: 0,
      organization_id: +organizationId,
      from: 'PC'
    })
    if(recommendList.res_code == 1 && recommendList.data && recommendList.data.length>0){
      recommendList.data.map(t => {
        t.type = ['product', 'collection', 'live'][t.type - 1]
        if(t.type == 'product'){
          t.new_img_url = JSON.parse(t.new_img_url)
          t.default = t.new_img_url.default
          t.video = t.new_img_url.video
        }else t.default = [t.new_img_url]
      })
    }
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    const RENDERS = {
      swiper,
      recommendList,
      token: this.ctx.app.config.tokenName,
      openClassList,
      env,
      userInfo,
      doText: domain,
      ids: organizationId,
      localhostUrl: this.ctx.request.header.host
    }
    if(domain == 'hc' || domain == 'alliancebrh') await this.ctx.render('videoIndex', RENDERS)
    else await this.ctx.render('index', RENDERS)
  }
  async login() {
    let env = this.app.config.env
    await this.ctx.render('login', { env })
  }
  async witnessAuthorization() {
    let env = this.app.config.env
    let cookiesDomain = this.ctx.app.config.cookiesDomain
    await this.ctx.render('witnessAuthorization', { env, cookiesDomain })
  }
  async index() {
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    await this.ctx.render('ucenter/index', { env, userInfo }) //Vue个人中心
  }
  async register() {
    let env = this.app.config.env
    await this.ctx.render('register', { env }) //注册
  }
  async classRoom() {
    let domain = getDomain(this.ctx)
    let res = null
    let swiper = await this.ctx.service.api.curlPost("platform/banner/getBannerListWeb", {
      domain,
      position: 2,
      from: 'PC'
    })
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    let da = {
      type: 1,
      organization_id: +this.ctx.cookies.get("MechanismId"),
      from: 'PC',
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : ''
    }
    res = await this.ctx.service.api.curlPost("product/product/getProductList", da)
    // console.log(JSON.stringify(da));
    await this.ctx.render('classRoom', {
      res: res.res_code === 1 ? res : {data: []},
      swiper,
      doText: domain,
      token: this.ctx.app.config.tokenName,
      env,
      userInfo
    })
  }

  async test() {
    let user = await this.ctx.service.api.curlPost("user/user_info", {
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName)
    })
    this.ctx.cookies.set("head_img_url", user.msg.head_img_url, COOKIES_OPTION())
    let env = this.app.config.env
    await this.ctx.render("test", { user,  env })
  }
  async onlineclass() {
    let domain = getDomain(this.ctx)
    let res = await this.ctx.service.api.curlPost("product/product/getProductDetail", {
      product_id: parseInt(this.ctx.queries.product_id[0]),
      user_id: parseInt(this.ctx.cookies.get("user_id")),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
      collection_id: parseInt(this.ctx.queries.collection_id) ? parseInt(this.ctx.queries.collection_id[0]) : ''
    })
    let env = this.app.config.env
    if (res.res_code === 1) {
      await this.ctx.render("onlineClassCourse", {
        res,
        doText: domain,
        token: this.ctx.app.config.tokenName,
        env,
        product_id: parseInt(this.ctx.queries.product_id[0])
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async videos() {
    const da = {
      // curriculum_online_id: parseInt(this.ctx.queries.curid[0]),
      product_id: parseInt(this.ctx.queries.product_id[0]),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
    }
    let resInit = await this.ctx.service.api.curlPost('curriculum_online/getCatalogList', da)
    console.log('天下----A', JSON.stringify(resInit),'天下----A')
    // catalogCuid
    let env = this.app.config.env
    let onkl = 0
    if (resInit.res_code == 1) {
      for (let kl = 0; kl < resInit.data[0].online_list.length; kl++) {
        // console.log(resInit.data[0].online_list[kl].id,this.ctx.query.curid);
          // if (resInit.data[0].online_list[kl].id === parseInt(this.ctx.query.catalogCurid)) {
          //   onkl = kl
          //   break;
          // }
          if (resInit.data[0].online_list[kl].id === parseInt(this.ctx.query.curid)) {
            onkl = kl
            break;
          }
      }
      const onlines = resInit.data[0].online_list.length > 0 ? resInit.data[0].online_list[onkl] : null
      const res = {
        data: {
          next_curriculum_id: resInit.data[0].next_online_id,
          next_curriculum_title: resInit.data[0].next_online_title,
          curriculum_catalog: onlines ? onlines.chapter_list : [],
          curriculum_detail: onlines ? resInit.data[0].online_list : [{
            title: '',
            description: '',
            data_num: 0,
            homework_num: 0,
            finish_state: 0,
            is_comment: 0,
            is_pop: 0,
            is_lock: false
          }],
          product_info: resInit.data[0],
          last_video_section: {
              // curriculum_id: resInit.data[0].record_last_online_id ? resInit.data[0].record_last_online_id : onlines.id,
              catalog_id: onlines ? onlines.record_last_section_id : 0,
              chapter_id: onlines ? onlines.record_last_chapter_id : 0,
              group_orderby: onlines ? onlines.record_last_chapter_id : 0,
              catalog_type: onlines ? onlines.record_last_section_type : 0,
              finish: onlines ? onlines.record_last_section_finish : 0,
              unlock_time: false,
              unlock_type: 0,
              link_url: 0,
              is_mudo: 0,
              author_key: '',
              group_name: '',
              play_start_time: false,
              chapter_len: 0
          }
        }
      }
      let curidindex = 0
      let product_info = []
      let isScoreTable = false, firstList = []
      let lastCatalogList = []
      let firstVideoAndScore = ''
      let chapterFirstItemData = ''
      let setShow = (t) => {
        if(t){
          const now = new Date().getTime()
          const time = new Date(t).getTime()
          return now < time
        }else return false
      }
      if(res.data.curriculum_detail.length>0){
        let lastvideo = res.data.last_video_section.catalog_id
        let activeItem = null
        //课程
        res.data.curriculum_detail.map((ft, fi) => {
          const list = res.data.curriculum_detail[fi].chapter_list
          //章
          if(ft.chapter_list.length>0){
            ft.chapter_list.map((t,i) => {
              if(t.children.length>0) {
                chapterFirstItemData+= t.id + '|' + t.children[0].id + ','
              }
              if(i == (list.length - 1)){
                lastCatalogList.push(t.id)
              }
              t.score_info_id = t.children.length>0 ? t.children[t.children.length - 1].id : 0
              t.score_is_lock = false
              t.score_finish_state = 0
              t.score_id = 0
              t.next_catalog_id = 0
              let firstVideoIds = []
              if(t.children.length>0) { 
                //节
                t.children.map((ix, l) => {
                  if(ix.type == 0) {
                    firstVideoIds.push(ix.id)
                  }
                  ix.two_catalog_id = 0
                  ix.two_type = 0
                  ix.two_is_lock = false
                  ix.two_position = 0
                  ix.two_unlock_time = ''
                  ix.two_unlock_type = ''
                  ix.two_link_url = ''
                  ix.two_author_key = ''
                  ix.two_is_mudo = 0
                  ix.two_group_name = ''
                  ix.two_play_time = ''
                  ix.two_score_id = 0
                  ix.isItOpen = 0 // 1 未开放 0 开放
                  ix.isBeginShow = 0 // 1 未开播
                  ix.next_catalog_id = 0
                  ix.next_type = ''
                  ix.next_finish = false
                  ix.next_position = 0
                  ix.next_is_lock = false
                  ix.next_curriculum_id = 0
                  ix.next_unlock_time = ''
                  ix.next_unlock_type = ''
                  ix.next_group_name = ''
                  ix.next_play_time = ''
                  ix.next_link_url = ''
                  ix.next_author_key = ''
                  ix.next_is_mudo = ''
                  ix.next_chapter_len = 0
                  ix.next_chapter_id = 0
                  ix.next_score_id = 0
                  ix.score_id = t.children[t.children.length - 1].id
                  let list_cap = []
                  if(!ix.is_lock&&ix.unlock_type == 1&&ix.unlock_time) {
                    ix.is_lock = setShow(ix.unlock_time)
                  }
                  if(ix.unlock_type == 1&&ix.unlock_time){
                    ix.isItOpen = setShow(ix.unlock_time) ? 1 : 0
                  }
                  if(ix.type == 5&&ix.play_start_time){
                    ix.isBeginShow = setShow(ix.play_start_time) ? 1 : 0
                  }
                  if (res.data.curriculum_detail.length > fi + 1) {
                    list_cap = res.data.curriculum_detail[fi + 1].chapter_list 
                  } 
                  const setLock = (ixit) => {
                    if(!ixit.is_lock&&ixit.unlock_type == 1&&ixit.unlock_time) {
                      return setShow(ixit.unlock_time)
                    }else return ixit.is_lock
                  }
                  // console.log(l,t.children.length);
                  if(l===(t.children.length - 1)) {
                    if (list.length === (i + 1)) {
                      if (list_cap.length > 0 ) {
                        if (res.data.curriculum_detail[fi].finish_state == 2) {
                          // console.log(list_cap[0].children[0].id);
                          ix.next_catalog_id = list_cap[0].children[0].id
                          ix.next_type = list_cap[0].children[0].type
                          ix.next_finish = list_cap[0].children[0].finish
                          ix.next_position = list_cap[0].children[0].position
                          ix.next_is_lock = setLock(list_cap[0].children[0])
                          ix.next_curriculum_id = list_cap[0].curriculum_id
                          ix.next_unlock_time = list_cap[0].children[0].unlock_time
                          ix.next_unlock_type = list_cap[0].children[0].unlock_type
                          ix.next_group_name = list_cap[0].children[0].group_name
                          ix.next_play_time = list_cap[0].children[0].play_start_time
                          ix.next_link_url = list_cap[0].children[0].link_url
                          ix.next_author_key = list_cap[0].children[0].author_key
                          ix.next_is_mudo = list_cap[0].children[0].is_mudo
                          ix.next_chapter_len = list_cap[0].children.length
                          ix.next_chapter_id = list_cap[0].id
                          ix.next_score_id = list_cap[0].children[list_cap[0].children.length - 1].id
                        }
                      } else {
                        ix.next_catalog_id =  res.data.curriculum_detail[0].chapter_list[0].children[0].id
                        ix.next_type =  res.data.curriculum_detail[0].chapter_list[0].children[0].type
                        ix.next_finish =  res.data.curriculum_detail[0].chapter_list[0].children[0].finish
                        ix.next_position =  res.data.curriculum_detail[0].chapter_list[0].children[0].position
                        ix.next_is_lock =  setLock(res.data.curriculum_detail[0].chapter_list[0].children[0])
                        ix.next_curriculum_id = res.data.curriculum_detail[0].chapter_list[0].children[0].curriculum_id
                        ix.next_unlock_time = res.data.curriculum_detail[0].chapter_list[0].children[0].unlock_time
                        ix.next_unlock_type = res.data.curriculum_detail[0].chapter_list[0].children[0].unlock_type
                        ix.next_group_name = res.data.curriculum_detail[0].chapter_list[0].children[0].group_name
                        ix.next_play_time = res.data.curriculum_detail[0].chapter_list[0].children[0].play_start_time
                        ix.next_link_url = res.data.curriculum_detail[0].chapter_list[0].children[0].link_url
                        ix.next_author_key = res.data.curriculum_detail[0].chapter_list[0].children[0].author_key
                        ix.next_is_mudo = res.data.curriculum_detail[0].chapter_list[0].children[0].is_mudo
                        ix.next_chapter_len = res.data.curriculum_detail[0].chapter_list[0].children.length
                        ix.next_chapter_id = res.data.curriculum_detail[0].chapter_list[0].id
                        ix.next_score_id = res.data.curriculum_detail[0].chapter_list[0].children[res.data.curriculum_detail[0].chapter_list[0].children.length - 1].id
                      }
                    } else {
                      if((i + 1) < list.length&&list[i + 1].children&&list[i + 1].children.length>0){
                        ix.next_catalog_id =  list[i + 1].children[0].id
                        ix.next_type = list[i + 1].children[0].type
                        ix.next_finish =  list[i + 1].children[0].finish
                        ix.next_position =  list[i + 1].children[0].position
                        ix.next_is_lock =  setLock(list[i + 1].children[0])
                        ix.next_curriculum_id = list[i + 1].curriculum_id
                        ix.next_unlock_time = list[i + 1].children[0].unlock_time
                        ix.next_unlock_type = list[i + 1].children[0].unlock_type
                        ix.next_group_name = list[i + 1].children[0].group_name
                        ix.next_play_time = list[i + 1].children[0].play_start_time
                        ix.next_link_url = list[i + 1].children[0].link_url
                        ix.next_author_key = list[i + 1].children[0].author_key
                        ix.next_is_mudo = list[i + 1].children[0].is_mudo
                        ix.next_chapter_len = list[i + 1].children.length
                        ix.next_chapter_id = list[i + 1].id
                        ix.next_score_id = list[i + 1].children[list[i + 1].children.length - 1].id
                      }
                    }   
                  }else {
                    ix.next_catalog_id = t.children[l + 1].id
                    ix.next_type = t.children[l + 1].type
                    ix.next_finish = t.children[l + 1].finish
                    ix.next_position = t.children[l + 1].position
                    ix.next_is_lock = setLock(t.children[l + 1])
                    ix.next_curriculum_id = t.children[l + 1].curriculum_id
                    ix.next_unlock_time = t.children[l + 1].unlock_time
                    ix.next_unlock_type = t.children[l + 1].unlock_type
                    ix.next_group_name = t.children[l + 1].group_name
                    ix.next_play_time = t.children[l + 1].play_start_time
                    ix.next_link_url = t.children[l + 1].link_url
                    ix.next_author_key = t.children[l + 1].author_key
                    ix.next_is_mudo = t.children[l + 1].is_mudo
                    ix.next_chapter_len = t.children.length
                    ix.next_chapter_id = t.id
                    ix.next_score_id = t.children[t.children.length - 1].id
                  }
                  if(l===(t.children.length - 2)&&ix.next_type==4&&ix.next_finish&&list.length>(i + 1)&&list[i + 1].children.length>0) {
                    ix.two_catalog_id = list.length === (i + 1) ?  -1 : list[i + 1].children[0].id
                    ix.two_type = list.length === (i + 1) ?  'two_type' : list[i + 1].children[0].type
                    ix.two_is_lock = list.length === (i + 1) ?  'two_is_lock' : setLock(list[i + 1].children[0])
                    ix.two_position = list.length === (i + 1) ?  'two_position' : list[i + 1].children[0].position
                    ix.two_finish = list.length === (i + 1) ?  'two_finish' : list[i + 1].children[0].finish
                    ix.two_unlock_time = list.length === (i + 1) ?  'two_unlock_time' : list[i + 1].children[0].unlock_time
                    ix.two_unlock_type = list.length === (i + 1) ?  'two_unlock_type' : list[i + 1].children[0].unlock_type
                    ix.two_link_url = list.length === (i + 1) ?  'two_link_url' : list[i + 1].children[0].link_url
                    ix.two_score_id = list.length === (i + 1) ?  'two_score_id' : list[i + 1].children[list[i + 1].children.length - 1].id
                    ix.two_group_name = list.length === (i + 1) ?  'two_group_name' : list[i + 1].children[0].group_name
                    ix.two_play_time = list.length === (i + 1) ?  'two_play_time' : list[i + 1].children[0].play_start_time
                    ix.two_author_key = list.length === (i + 1) ?  'two_author_key' : list[i + 1].children[0].author_key
                    ix.two_is_mudo = list.length === (i + 1) ? 0 : list[i + 1].children[0].is_mudo
                  }
                  if(ix.id === lastvideo) {
                    activeItem = {...ix, catalog_id: lastvideo, chapter_len: t.children.length }
                  }
                })
              }
              if(t.children.length>0&&t.score_table_state === 1) { 
                firstList.push(i)
                t.score_is_lock = t.children[t.children.length - 1].is_lock
                t.score_finish_state = t.children[t.children.length - 1].finish_state
                t.score_id = t.children[t.children.length - 1].id
                t.next_catalog_id = t.children[t.children.length - 1].next_catalog_id
                firstVideoAndScore += firstVideoIds.join('/') + '|' + t.id + '|' + i + '|' + t.next_catalog_id 
                +'|' + t.score_id  + '|' + t.score_finish_state + '|' + t.score_info_id +  ','
              }else{
                firstVideoAndScore+= firstVideoIds.join('/') +'|' + t.score_id  +  ','
              }
              if(t.score_table_state === 1) isScoreTable = true
            })
          }
        });
        
        res.data.curriculum_detail.forEach((ele,k) => {
          // console.log(ele,k);
          if (this.ctx.query.curid == ele.id) {
            curidindex = k
          }
        });
        if(lastvideo === 0) {
          activeItem = {
            ...res.data.curriculum_detail[onkl].chapter_list[0].children[0], 
            catalog_id: res.data.curriculum_detail[onkl].chapter_list[0].children[0].id,
            unlock_time: res.data.curriculum_detail[onkl].chapter_list[0].children[0].unlock_time || '',
            unlock_type: res.data.curriculum_detail[onkl].chapter_list[0].children[0].unlock_type || '',
            link_url: res.data.curriculum_detail[onkl].chapter_list[0].children[0].type == 5 ? res.data.curriculum_detail[onkl].chapter_list[0].children[0].link_url : '',
            play_start_time: res.data.curriculum_detail[onkl].chapter_list[0].children[0].type == 5 ? res.data.curriculum_detail[onkl].chapter_list[0].children[0].play_start_time : '',
            author_key: res.data.curriculum_detail[onkl].chapter_list[0].children[0].type == 5 ? res.data.curriculum_detail[onkl].chapter_list[0].children[0].author_key : '',
            is_mudo: res.data.curriculum_detail[onkl].chapter_list[0].children[0].type == 5 ? res.data.curriculum_detail[onkl].chapter_list[0].children[0].is_mudo : '',
            chapter_len: res.data.curriculum_detail[onkl].chapter_list[0].children[0].length
          }
        }
        if(activeItem){
          res.data.last_video_section = {...activeItem, item_type: 1}
        } else {
          res.data.last_video_section = {item_type: 'deletes'}
        } 
        const {study_mode, study_count, user_study_count, is_alert, student_product_id, student_product_state, evaluate_state, qa_state, play_page_template} = res.data.product_info
        product_info = [study_mode, study_count, user_study_count, is_alert, student_product_id, student_product_state, evaluate_state, qa_state, play_page_template]
      }
      let next_cur_id = 0
      if (res.data.curriculum_detail[curidindex + 1]) {
        next_cur_id = res.data.curriculum_detail[curidindex + 1].id
      } else {
        next_cur_id = res.data.curriculum_detail[curidindex].id
      }
      console.log(res.data.last_video_section,'统一')
      await this.ctx.render("videos", {
        chapterFirstItemData,
        firstVideoAndScore,
        res,
        LLLEN: resInit.data[0].online_list.length > 0 ? resInit.data[0].online_list.length : 0,
        CLEN: res.data.curriculum_detail.length > 0 ? res.data.curriculum_detail[0].chapter_list[0].children.length : 0,
        product_info,
        firstIndex: firstList.length > 0 ? firstList[0] : 0,
        isScoreTable,
        token: this.ctx.app.config.tokenName,
        env,
        lastCatalogList,
        curidindex,
        next_cur_id
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async news() {
    let res = await this.ctx.service.api.curlPost("platform/news/getNewsListWeb", {
      page_num: this.ctx.queries.page_num ? this.ctx.queries.page_num : 1,
      organization_id: +this.ctx.cookies.get("MechanismId"),
      page_size: 6
    })
    let env = this.app.config.env
    let page_all = Math.ceil(res.data.count / 6);
    await this.ctx.render("newsDetial", {
      res,
      token: this.ctx.app.config.tokenName,
      page_all,
      env
    })
  }
  async newsDesc() {
    let res = await this.ctx.service.api.curlPost('platform/news/getNewsDetailWeb', {
      id: parseInt(this.ctx.queries.news_id)
    })
    let env = this.app.config.env
    await this.ctx.render('newsDesc', {
      token: this.ctx.app.config.tokenName,
      res,
      env
    })
  }
  async sendsms() {
    let msg = this.ctx.request.body;
    let res = await this.ctx.service.api.curlPost("sms/send_sms", msg)
    this.ctx.body = { res }
  }
  async regist() {
    let msg = this.ctx.request.body;
    let res = await this.ctx.service.api.curlPost("user/regist", {...msg, organization_id: parseInt(this.ctx.cookies.get("MechanismId"))})
    this.ctx.body = { res }
  }
  async myRetest() {
    let env = this.app.config.env
    await this.ctx.render("myRetest", {
      token: this.ctx.app.config.tokenName,
      env
    })
  }
  async payment() {
    let domain = getDomain(this.ctx)
    if (this.ctx.queries.product_id) {
      let product_detail = await this.ctx.service.api.curlPost("product/product/getProductDetail", {
        product_id: parseInt(this.ctx.queries.product_id[0]),
        user_id: parseInt(this.ctx.cookies.get("user_id")),
      })
      let env = this.app.config.env
      if (product_detail.res_code == 1) {
        await this.ctx.render("payment", {
          product_detail: product_detail.data,
          token: this.ctx.app.config.tokenName,
          doText: domain,
          env,
          ctype: 0,
          byid: parseInt(this.ctx.queries.product_id[0])
        })
      } else {
        await this.ctx.render("login", { env })
      }
    } else if (this.ctx.queries.collection_id) {
      let product_detail = await this.ctx.service.api.curlPost("product/collection/getMyselfCollection", {
        collection_id: parseInt(this.ctx.queries.collection_id[0]),
        token: this.ctx.cookies.get(this.ctx.app.config.tokenName),
        page_num: 1,
        page_size: 999
      })
      let env = this.app.config.env
      if (product_detail.res_code == 1) {
        await this.ctx.render("payment", {
          product_detail: product_detail.data.collection_detail,
          token: this.ctx.app.config.tokenName,
          doText: domain,
          env,
          ctype: 1,
          byid: parseInt(this.ctx.queries.collection_id[0])
        })
      } else {
        await this.ctx.render("login", { env })
      }
    } else {
      let product_detail = await this.ctx.service.api.curlPost("live/front/getLiveDetail", {
        live_id: parseInt(this.ctx.queries.liveid[0]),
        token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
      })
      let env = this.app.config.env
      if (product_detail.res_code == 1) {
        await this.ctx.render("payment", {
          product_detail: product_detail.data.live_detail,
          token: this.ctx.app.config.tokenName,
          doText: domain,
          env,
          ctype: 2,
          byid: parseInt(this.ctx.queries.liveid[0])
        })
      } else {
        await this.ctx.render("login", { env })
      }
    }
  }
  async PaymentResult() {
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    await this.ctx.render("PublicPaymentResult", {
      token: this.ctx.app.config.tokenName,
      env,
      userInfo
    })
  }
  async replacePayment() {
    let res = await this.ctx.service.api.curlPost("order/setCancelOrder", {
      order_id: this.ctx.queries.order_id,
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName),
    })
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    await this.ctx.render("replacePayment", {
      res,
      token: this.ctx.app.config.tokenName,
      env,
      userInfo
    })
  }
  async aboutUs() {
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    await this.ctx.render("AboutUs", {
      token: this.ctx.app.config.tokenName,
      env,
      userInfo
    })
  }
  async privacyStatement() {
    let env = this.app.config.env
    let userInfo = await GET_USER_INFO(this.ctx)
    await this.ctx.render("PrivacyStatement", {
      token: this.ctx.app.config.tokenName,
      env,
      userInfo
    })
  }
  async logout() {
    let out = await this.ctx.service.api.curlPost("user/logout", {
      from: "web",
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName),
    })
    const cookiesOptionOut = () => {
      return {
        signed: false,
        maxAge: 0,
        expires: new Date(Date.now() - 1000 * 3600 * 24),
        httpOnly: false
      }
    }
    this.ctx.cookies.set("head_img_url", '', cookiesOptionOut());
    this.ctx.cookies.set(this.ctx.app.config.tokenName, '', cookiesOptionOut());
    this.ctx.cookies.set("user_id", "", cookiesOptionOut())
    this.ctx.cookies.set("PRODUCTID", "", cookiesOptionOut())
    this.ctx.cookies.set("video_ids", "", cookiesOptionOut())
    // this.ctx.cookies.set("met_web_witness_authorization", "", {
    //   expires: new Date(Date.now() + 1000 * 3600 * 24),
    //   httpOnly: false,
    //   domain: this.ctx.app.config.cookiesDomain
    // })
    this.ctx.body = { out }
  }
  async classDetial() {
    let env = this.app.config.env
    let domain = getDomain(this.ctx)
    const das = {
      curriculum_online_id: parseInt(this.ctx.queries.curriculum),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
    }
    let res = await this.ctx.service.api.curlPost("product/curriculum_online_catalog/front_get_list", das)
    if (res.res_code == 1) {
      await this.ctx.render("classDetial", {
        res,
        doText: domain,
        token: this.ctx.app.config.tokenName,
        env,
        product_name: this.ctx.queries.product_name,
        product_id: parseInt(this.ctx.queries.product_id),
        collection_id: parseInt(this.ctx.queries.collection_id),
        collection_name: this.ctx.queries.curriculum_name
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async liveClass() {
    let env = this.app.config.env
    let res = await this.ctx.service.api.curlPost("live/front/getLiveDetail", {
      live_id: parseInt(this.ctx.queries.liveid),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
    })
    if (res.res_code == 1) {
      await this.ctx.render("liveClass", {
        res,
        token: this.ctx.app.config.tokenName,
        env,
        product_name: this.ctx.queries.product_name,
        product_id: parseInt(this.ctx.queries.product_id),
        collection_id: parseInt(this.ctx.queries.collection_id),
        collection_name: this.ctx.queries.curriculum_name
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async liveSingleClass() {
    let env = this.app.config.env
    let res = await this.ctx.service.api.curlPost("live/front/getLiveDetail", {
      live_id: parseInt(this.ctx.queries.liveid),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
    })
    if (res.res_code == 1) {
      await this.ctx.render("liveSingleClass", {
        res,
        token: this.ctx.app.config.tokenName,
        env,
        product_name: this.ctx.queries.product_name,
        product_id: parseInt(this.ctx.queries.product_id),
        collection_id: parseInt(this.ctx.queries.collection_id),
        collection_name: this.ctx.queries.curriculum_name
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async classCollection() {
    let domain = getDomain(this.ctx)
    let res = await this.ctx.service.api.curlPost("product/collection/getMyselfCollection", {
      collection_id: parseInt(this.ctx.queries.collection_id[0]),
      token: this.ctx.cookies.get(this.ctx.app.config.tokenName) ? this.ctx.cookies.get(this.ctx.app.config.tokenName) : '',
      page_num: 1,
      page_size: 999
    })
    let env = this.app.config.env    
    if (res.res_code === 1) {
      await this.ctx.render("classCollection", {
        res,
        doText: domain,
        token: this.ctx.app.config.tokenName,
        env
      })
    } else {
      await this.ctx.render("login", { env })
    }
  }
  async scanLoginSetCookie() {
    const da = this.ctx.request.body;
    this.ctx.cookies.set(this.ctx.app.config.tokenName, da.token, COOKIES_OPTION());
    // this.ctx.cookies.set('met_web_witness_authorization', da.token, {
    //   expires: new Date(Date.now() + 1000 * 3600 * 24),
    //   httpOnly: false,
    //   domain: this.ctx.app.config.cookiesDomain
    // });
  }
  async directRegistration(){
    let islogin = this.ctx.request.body;
    if (islogin.res_code === 1) {
      this.ctx.cookies.set(this.ctx.app.config.tokenName, islogin.data.token, COOKIES_OPTION());
      let login = await this.ctx.service.api.curlPost("user/getUsreDetail", {
        organization_id: parseInt(this.ctx.cookies.get("MechanismId")),
        token: islogin.data.token,
        from: "web"
      })
      this.ctx.cookies.set("head_img_url", login.data.head_img_url, COOKIES_OPTION());
      this.ctx.cookies.set("user_id", login.data.id, COOKIES_OPTION())
      this.ctx.cookies.set("integrated", login.data.integrated, COOKIES_OPTION())
      this.ctx.cookies.set('have_product', login.data.have_product, COOKIES_OPTION())
      this.ctx.cookies.set("new_msg", login.data.new_msg, COOKIES_OPTION())
      this.ctx.body = {
        res_code: 1,
        nick_name: login.data.realname == '' ? login.data.username : login.data.realname
      }
    } else {
      this.ctx.body = {
        res_code: -1,
        msg: islogin.msg
      }
    }
  }
  async userlogin() {
    const formData = this.ctx.request.body;
    const smsData = { phone: formData.username, sms: formData.password, from: "web" }
    const loginData = formData.type == 1 ? { username: formData.username, password: formData.password, from: "web" } : smsData
    let islogin = await this.ctx.service.api.curlPost( formData.type == 1 ? "user/loginWeb" : "user/loginWebSms", loginData)
    if (islogin.res_code === 1) {
      this.ctx.cookies.set(this.ctx.app.config.tokenName, islogin.data.token, COOKIES_OPTION());
      // this.ctx.cookies.set('met_web_witness_authorization', islogin.data.token, {
      //   expires: new Date(Date.now() + 1000 * 3600 * 24),
      //   httpOnly: false,
      //   domain: this.ctx.app.config.cookiesDomain
      // });
      let login = await this.ctx.service.api.curlPost("user/getUsreDetail", {
        organization_id: parseInt(this.ctx.cookies.get("MechanismId")),
        token: islogin.data.token,
        from: "web"
      })
      this.ctx.cookies.set("head_img_url", login.data.head_img_url, COOKIES_OPTION());
      this.ctx.cookies.set("user_id", login.data.id, COOKIES_OPTION())
      this.ctx.cookies.set("integrated", login.data.integrated, COOKIES_OPTION())
      this.ctx.cookies.set('have_product', login.data.have_product, COOKIES_OPTION())
      this.ctx.cookies.set("new_msg", login.data.new_msg, COOKIES_OPTION())
      this.ctx.body = {
        res_code: 1,
        nick_name: login.data.realname == '' ? login.data.username : login.data.realname
      }
    } else {
      this.ctx.body = {
        res_code: -1,
        msg: islogin.msg
      }
    }
  }
}

module.exports = HomeController;