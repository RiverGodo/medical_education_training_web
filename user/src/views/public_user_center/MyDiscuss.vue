<template>
  <div class="course">
      <empty-msg v-if="!CurrData || CurrData.res_code != 1 || CurrData.data.length == 0">
        <p>此产品暂无在线直播课</p>
      </empty-msg>
      <el-row class="onlineCourse" v-else  v-for="(item,index) in CurrData.data" :key="index">
        <div @click="seeLive(item.id)" class="clickableContainer">
          <el-row style="width:100%" type="flex">
            <img  class="avatar lazyload" :src="getAvatar(item.img_url)">
            <div style="overflow:hidden; width: 100%;" class="mainContent">
              <p class="title"><span v-if="item.live_status == 1" class="orige">直播中</span>{{item.title}}</p>
              <p class="short-dsc">{{item.short_description}}</p>
              <el-row type="flex">
                <div style="width:100%;padding-top:27px;">
                  <div style="width:100%" class="progress">
                    <div  v-if="item.catalog_finish_num != 0 && item.catalog_num != 0" :style="{'width': item.catalog_finish_num/item.catalog_num*100 + '%'}" ></div>
                  </div>
                  <div v-if="item.catalog_finish_num != item.catalog_num" >
                    <div class="progress-detail isstydu">
                      <span>已学习</span>
                      <span v-if="item.catalog_finish_num == 0">{{item.catalog_finish_num}}</span>
                      <span v-else style="color:#3daaff;">{{item.catalog_finish_num}}</span>/
                      <span>{{item.catalog_num}}课时</span>
                    </div>
                  </div>
                  <div  v-if="item.catalog_num == item.catalog_finish_num && item.catalog_num != 0"  class="progress-detail" >
                    <span style="font-size:18px;vertical-align: text-top;"  class="dscj-webfont-ok-sign" ></span>
                    已学完{{item.catalog_num}}课时
                  </div>
                </div>
              </el-row>
            </div>
          </el-row>
        </div>
        <div v-show="liveshow == item.id" class="live_main">
          <div v-for="(item2, index2) in item.catalogs" :key="index2" @click="goVhall(item2.class_id,item2.live_catalog_id,item2.state)"  class="live_class">
              <i v-if="item2.state == 1" class="live-flag">
                  <span class="live-icon"></span>
              </i>
              <img v-else-if="item2.state == 3" class="live_class_img" src="../../../static/img/relive.png" alt="">
              <img v-else class="live_class_img" src="../../../static/img/playlive.png" alt="">
              <div class="live_class_left">
                  <p class="titles">
                      <span v-if="item2.state == 1" class="orige">直播中</span>
                      <span v-else-if="item2.state == 3" class="blue">回放</span>
                      <span v-else></span>
                      <span class="bluetitles">{{item2.title}}</span>
                      <span v-if="item2.student_catalog_state == 1" class="isseelive">已看直播</span>
                      <span v-if="item2.student_catalog_state == 2" class="isrebacklive">已看回放</span>
                  </p>
                  <p class="desc">{{item2.short_description}}</p>
                  <p class="data"><span v-show="item2.start_time != null">上课时间：{{item2.start_time}} &nbsp;&nbsp;&nbsp;</span> 直播时长：{{item2.duration}}分钟</p>
              </div>
              <div class="live_class_right">
                  <div class="live_right_top">
                      <img :src="item2.teacher_img_url" alt="">
                      <div class="live_teachername">
                          <p class="name">{{item2.teacher_name}}</p>
                          <p class="type">课程讲师</p>
                      </div>
                  </div>
                  <div v-show="item2.realname != null" class="live_right_end">
                      <img :src="item2.instructor_img_url" alt="">
                      <div class="live_teachername">
                          <p class="name">{{item2.realname}}</p>
                          <p class="type">课程导师</p>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </el-row>
      <id-dialog v-show="idDialogVisible" @isshowDia="isShowlogs"></id-dialog>
  </div>
</template>
<script>
import EmptyTemplate from "../../components/EmptyTemplate";
import * as CurriculumAPIs from "../../api/my_curriculum";
import * as LiveAPIs from "../../api/my_live";
import { mapState } from "vuex";
import IdDialog from "../../components/IdDialog.vue";
export default {
  data(){
    return{
      CurrData: {},
      items:[1,2,3],
      liveshow:0,
      idDialogVisible:false,
    }
  },
  components: {
    "empty-msg": EmptyTemplate,
    "id-dialog": IdDialog
  },
  watch:{
    changeIDs(curVal, oldVal){
      this.getLive();
    }
  },
  methods:{
    getAvatar(item) {
      var url = item;
      return url ? url : "../../assets/img/icon/default-header.jpg";
    },
    seeLive(id){
      LiveAPIs.liveCheck(id).then(res => {
        if (this.liveshow == id) {
          this.liveshow = 0
        }else{
          this.liveshow = id
        }
      })
    },
    getLive(){
      LiveAPIs.getMyLive().then(res => {
        this.CurrData = res.data;
      })
    },
    goVhall(id,liveid,state){
      if (getCookies('integrated') == 'true') {
        LiveAPIs.getStudentAddress(id).then(res => {
          if (res.data.res_code == 1) {
            this.$config.sendLogTypes(2)
            window.open(res.data.data.url)
          }else{
            alert(res.data.msg)
          }
        })
        LiveAPIs.liveChangeState(liveid,state)
      }else{
        this.idDialogVisible = true
      }
    },
    isShowlogs(payload) {
      this.idDialogVisible = payload
    }
  },
  computed:{
    ...mapState({
      productx_id:state => state.change_id.productx_id
    }),
    changeIDs(){
      return this.$store.state.change_id.productx_id
    }
  },
  mounted(){
    this.getLive();
  }
}
</script>
<style lang="less" scoped>
.course {
  .clickableContainer {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #eeeeee;
    height: 100%;
    padding: 30px 0;
    overflow: hidden;
  }
  .progress-detail {
    font-size: 14px;
    color: #3daaff;
    letter-spacing: 0;
    margin-top: 21px;
  }
  .isstydu{
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #B4B4B4;
    letter-spacing: 1px;
    text-align: left;
    display: flex;
    width: 372px;
    .isstydu-text{
      display: flex;
      margin-left: auto;
      p{
        background: #E2F3FF;
        border-radius: 11px;
        border-radius: 11px;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #239BF9;
        letter-spacing: 1px;
        text-align: center;
        width: 50px;
        height: 22px;
        margin-right: 10px;
        line-height: 22px
      }
    }
  }
  .el-tabs__header {
    padding-top: 18px;
    margin: 0px;
  }
  .el-tabs__item {
    height: auto;
    line-height: 0px;
    margin-bottom: 20px;
  }
  .el-tabs__active-bar {
    background-color: #3daaff;
  }
  .tab {
    padding-bottom: 20px;
    font-size: 18px;
    line-height: 25px;
    letter-spacing: 1px;
    color: #141111;
    padding-left: 24px;
    padding-right: 24px;
  }
  .avatar {
    min-width: 288px;
    min-height: 162px;
    max-width: 288px;
    max-height: 162px;
    width: 288px;
    border-radius: 2px;
  }
  .mainContent {
    margin-left: 30px;
    .short-dsc {
      padding-top: 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      height: 40px;
      opacity: 0.6;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      letter-spacing: 1px;
    }
    .orige{
      display: inline-block;
      width: 52px;
      height: 20px;
      line-height: 20px;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #FFFFFF;
      letter-spacing: 0;
      background: #F54802;
      border-radius: 2px;
      border-radius: 2px;
      text-align: center;
      margin-right: 10px;
    }
  }
  .onlineCourse {
    cursor: pointer;
    .live_main{
    }
    .title {
      min-width: 300px;
      max-width: 500px;
      font-size: 18px;
      line-height: 24px;
      color: #141111;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .progress {
      width: 360px;
      margin-top: 10px;
      height: 10px;
      background: #f6f6f6;
      border-color: #ffffff;
      border-radius: 5px;
      div {
        height: 10px;
        background-color: #3daaff;
        border-radius: 5px;
      }
    }
    .statisticPanel {
      text-align: center;
      margin-top: 4px;
      margin-bottom: 4px;
      .section {
        padding-left: 20px;
        padding-right: 20px;
        border-right-width: 2px;
        border-right-color: #e5e5e5;
        border-right-style: solid;
      }
      .property {
        width: 32px;
        margin-bottom: 6px;
        font-size: 16px;
        line-height: 22px;
        color: #141111;
      }
    }
    .property {
      margin-bottom: 6px;
      font-size: 16px;
      line-height: 22px;
      color: #141111;
    }
    .value {
      font-size: 20px;
      line-height: 25px;
      letter-spacing: 2px;
      color: #141111;
    }
    .icon {
      margin-top: auto;
      margin-right: 0 !important;
      width: 39.2px;
      height: 39.2px;
      border-radius: 50%;
      span {
        font-size: 32px;
      }
      .dscj-webfont-play-sign::before {
        color: #3daaff;
      }
      .dscj-webfont-ok-sign::before {
        color: #3daaff;
      }
      .dscj-webfont-noplay-sign::before {
        color: #dddddd;
      }
      .size {
        font-size: 32px;
      }
    }
  }
  .offline-main {
    .el-dialog {
      width: 600px;
      .el-dialog__header {
        position: relative;
        &:after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -170px;
          height: 1px;
          background: #ccc;
          width: 100%;
        }
      }
      .dialog-header {
        h1,
        p {
          text-align: center;
        }
        h1 {
          font-size: 36px;
          color: #3daaff;
          letter-spacing: 0;
        }
        p {
          font-size: 16px;
          color: #141111;
          letter-spacing: 0;
          margin-top: 15.2px;
        }
        margin-bottom: 103.4px;
      }
      .el-date-editor {
        width: 100%;
      }
      .city {
        text-align: justify;
        .el-select {
          width: 45%;
          display: inline-block;
        }
        .justify-flexd {
          width: 100%;
          line-height: 0;
          height: 0;
          display: inline-block;
        }
        .el-form-item__content {
          line-height: 0;
        }
      }
    }
    .dialog-footer {
      text-align: center;
      margin-bottom: 70px;
      button {
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 2px;
        background: #3daaff;
        border-radius: 4px;
        width: 200px;
        height: 45px;
        border: 0;
        outline: none;
      }
    }
    .el-form {
      padding: 0 50px 0 50px;
    }
  }
  .offline-course {
    &:nth-of-type(1) {
      margin-top: 20px;
    }
    .offline-course-main-container {
      border-bottom: 0;
      .offline-course-main {
        padding: 30px 20px;
        background: #ffffff;
        border-bottom: 1px solid #dddddd;
        .offline-course-main-left {
          p {
            margin-top: 14.3px;
            span {
              margin: 0 5px 0 5px;
            }
            font-size: 12px;
            color: #4c4c4c;
            letter-spacing: 0;
          }
        }
        .offline-course-main-right {
          position: relative;
        }
      }
      .offline-course-sub-expand {
        width: 95%;
        margin: 10px auto;
        .detail-title {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          width: 100%;
        }
        .detail-time {
          text-align: right;
          font-size: 16px;
          color: #757575;
          letter-spacing: 0;
          .teach-time {
            display: inline-block;
            width: 100px;
            text-align: center;
          }
          .teacher-name {
            display: inline-block;
            span {
              display: inline-block;
              min-width: 60px;
              text-align: left;
            }
          }
        }
        .offline-course-sub-row {
          padding-top: 21px;
          font-size: 16px;
          &:last-child {
            margin-bottom: 50px;
          }
          &:first-child {
            margin-top: 30px;
          }
        }
      }
    }
  }
}
.my-homework-view {
  .homework-list-header {
    padding-left: 10px;
    padding-top: 20px;
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #757575;
    font-size: 18px;
    line-height: 25px;
    letter-spacing: 1px;
    color: #141111;
  }
  .homework-list-body {
    margin-top: 20px;
    .el-table__expanded-cell {
      padding: 0;
    }
    .upload-field {
      border-bottom: 0;
    }
    .pingyu {
      letter-spacing: 1px;
      line-height: 25px;
      font-size: 18px;
    }
    .unread {
      color: #ccc;
    }
    .query-teacher-content {
      .el-dialog__header,
      .el-dialog__body {
        text-align: left;
      }
    }
  }
  .el-table td,
  .el-table th.is-leaf {
    border-bottom-color: #e5e5e5;
  }
  .el-table {
    .unlock {
      color: #cccccc;
    }
    th {
      font-weight: normal;
    }
    td {
      padding-top: 40px;
      padding-bottom: 40px;
      height: auto;
    }
    .el-table__expand-icon {
      height: 10px;
    }
    .el-table__expanded-cell {
      box-shadow: unset;
    }
    th > .cell {
      font-size: 16px;
      line-height: 22px;
      color: #141111;
    }
    border: none;
    &::after {
      background: none;
    }
    .status {
      span {
        vertical-align: middle;
        font-size: 22px;
        color: #3daaff;
        letter-spacing: 1px;
        &::before {
          vertical-align: top;
        }
      }
    }
    .hidden-columns {
      visibility: visible;
      position: relative;
      z-index: 1;
      span {
        position: absolute;
        right: 48px;
        top: 0;
        height: 50px;
        line-height: 50px;
        z-index: 5;
        font-size: 16px;
        color: #141111;
      }
    }
    .el-table__header {
      tr {
        height: 50px;
        font-size: 16px;
        color: #141111;
      }
    }
    .el-table__body {
      width: 100% !important;
      tr {
        color: #141111;
        letter-spacing: 1px;
        line-height: 25px;
        font-size: 18px;
      }
      .cell {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        .el-icon-arrow-right:before {
          content: "\E604";
        }
        .el-table__expand-icon--expanded {
          transform: rotate(90deg);
        }
      }
      .el-table__expand-icon {
        color: #999999;
        font-size: 14px;
      }
      .el-table__expanded-cell {
        background-color: #fbfbfb;
        .el-row {
          line-height: 1.5em;
        }
        .upload-homework {
          margin: 25px 50px 30px;
        }
        .upload-work {
          margin-left: 50px;
          margin-right: 50px;
          padding-bottom: 24px;
          .download-item {
            margin-bottom: 6px;
          }
        }
        .work-description {
          font-size: 16px;
          color: #141111;
          line-height: 28px;
          letter-spacing: 0.8px;
          margin-bottom: 20px;
          width: 100%;
          position: relative;
          p,
          span {
            white-space: normal;
          }
        }
        .btn-space {
          float: right;
          text-align: right;
          button {
            background: #3daaff;
            border-radius: 4px;
            width: 90px;
            height: 28px;
            line-height: 0;
            font-size: 14px;
            color: #ffffff;
            letter-spacing: 1px;
          }
        }
        .upload-notice {
          margin-top: 10px;
          text-align: right;
        }
        .homework-main-container {
          margin-top: 30px;
          .homework-title {
            font-size: 16px;
            line-height: 22px;
            color: #141111;
            font-weight: bold;
            margin-left: 50px;
            margin-bottom: 12px;
          }
          .my-upload {
            border-top: 2px solid #cccccc;
            margin-left: 50px;
            margin-right: 50px;
            padding-bottom: 20px;
            padding-top: 20px;
            padding-top: 30px;
            padding-bottom: 24px;
            font-size: 16px;
            color: #141111;
            letter-spacing: 0;
            .myUploadPanelRow {
              margin-bottom: 6px;
            }
            button {
              align-self: center;
              height: 25px;
            }
            .title {
              font-size: 16px;
              line-height: 22px;
              color: #141111;
              font-weight: bold;
              margin-bottom: 12px;
            }
            .download-item {
              align-self: center;
            }
            .date {
              align-self: center;
              margin-left: 10px;
              margin-right: 10px;
              font-size: 13px;
              color: #757575;
              line-height: 15px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }
        }
        .upload-item {
          font-size: 14px;
          width: 250px;
          height: 32px;
          background: #ffffff;
          border: 1px solid #cccccc;
          border-radius: 4px;
          line-height: 32px;
          span {
            margin-left: 8px;
            margin-right: 8px;
          }
        }
      }
    }
    th,
    th div {
      background: #fbfbfb;
      border-bottom: 0;
    }
  }
  /deep/ .upload-btn {
    margin-left: 0px !important;
    background: #ffffff;
    border-radius: 4px;
    width: 100px;
    height: 34px;
    line-height: 0;
    font-size: 14px;
    color: #3daaff;
    letter-spacing: 1px;
    border: none;
    border: 1px solid #c0c0c0;
    border-radius: 2px;
    text-align: right;
    background-repeat: no-repeat;
    background-position: left;
    background-position-x: 12px;
    border: 1px solid #4098FF;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #4098FF;
    letter-spacing: 0;
    span{
      padding-left: 12px;
    }
  }
   /deep/ .upload-btn2 {
    margin-left: 0px !important;
    background: #ffffff;
    border-radius: 4px;
    width: 100px;
    height: 34px;
    line-height: 0;
    font-size: 14px;
    color: #3daaff;
    letter-spacing: 1px;
    border: none;
    border: 1px solid #c0c0c0;
    border-radius: 2px;
    text-align: right;
    background: url(../../assets/pngicon.png);
    background-repeat: no-repeat;
    background-position: left;
    background-position-x: 12px;
    border: 1px solid #4098FF;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #4098FF;
    letter-spacing: 0;
    span{
      padding-left: 12px;
    }
  }
}
.expand-icon {
  position: absolute;
  cursor: pointer;
  right: 0;
  &::before {
    position: absolute;
    right: 33px;
    top: 0;
    content: "";
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid #ccc;
  }
}
.expand-icon-blu {
  position: absolute;
  cursor: pointer;
  right: 0;
  &::before {
    position: absolute;
    right: 33px;
    top: 0;
    content: "";
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid #3daaff;
  }
}
.work-description {
  font-size: 16px;
  color: #141111;
  line-height: 28px;
  letter-spacing: 0.8px;
  margin-bottom: 20px;
  width: 100%;
  position: relative;
  p,
  span {
    white-space: normal;
  }
  img {
    width: 100%;
    height: 100%;
  }
}
.colloo {
  color: #dddddd !important;
}
.colloo::before {
  color: #dddddd !important;
}
.teacher-header{
  padding-left: 35px;
  .th-main{
    display: flex;
    margin-bottom: 23px;
    margin-top: 23px;
  }
  .tl-main{
    display: flex;
  }
  .th-img{
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 11px;
  }
  .th-desc{
    .th-name{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      line-height: 18px;
      margin-bottom: 12px;
      display: -webkit-box;
      -o-text-overflow: ellipsis;
      text-overflow: ellipsis;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
      width: 66px;
      overflow:hidden;
      white-space:normal; 
      word-break:break-all;
      text-overflow:ellipsis;
    }
    .th-type{
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #8A8A8A;
      letter-spacing: 0;
      line-height: 14px;
    }
  }
}
.common-course-list{
  .title-top-number{
    font-family: HelveticaNeue;
    font-size: 36px;
    color: #F54802;
    letter-spacing: 0;
    position: absolute;
    right: 10%;
    span{
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #F54802;
      letter-spacing: 0;
    }
  }
  .list-top{
    background: #fcfcfc;
    margin-top: 20px;
    margin-bottom: 20px;
    padding-left: 20px;
    .list-top-title{
      margin-top:20px;
      margin-bottom:15px;
      margin-left: 20px;
      .top-title-desc{
        letter-spacing: 0;
        display:flex;
        font-size:18px;
        line-height: 33px;
        font-family: PingFangSC-Medium;
        font-size: 20px;
        color: #333333;
        letter-spacing: 1px;
        margin-top: 12px;
        margin-bottom: 10px;
        .top-title-top{
          .title-top-type{
            font-family: PingFangSC-Regular;
            font-size: 18px;
            color: #3DAAFF;
            letter-spacing: 2.25px;
            text-align: right;
          }
        }
      }
      .top-title-msdesc{
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #777777;
        letter-spacing: 0;
        line-height: 24px;
      }
      .title-top-btn{
        width:80px;
        height:33px;
        background: #DDDDDD;
        border-radius: 2px;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #8A8A8A;
        letter-spacing: 1px;
      }
    }
    .list-top-desc{
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #777777;
      letter-spacing: 0;
      display: flex;
      .list-top-desc-main{
        display: flex;
        background: #FF5900;
        border-radius: 11px;
        border-radius: 11px;
        width: 66px;
        height: 22px;
        line-height: 22px;
        img{
          width: 10px;
          height: 12px;
          margin-top: 6px;
          margin-left: 8px;
        }
        p{
          font-family: PingFangSC-Medium;
          font-size: 13px;
          color: #FFFFFF;
          letter-spacing: 0;
          padding-left: 2px;
        }
      }
    }
  }
  .myUploadPanelRow{
    .myUp-top-fj{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
          line-height: 40px;
          margin-right: 10px;
        }
    .myUp-top{
      display:flex;
      width:384px;
      height:40px;
      background: #FFFFFF;
      border: 1px solid #DDDDDD;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom:20px;
      .myUp-top-title{
        margin-top: 10px;
        margin-bottom: 10px;
        margin-left: 15px;
        display: flex;
        width: 100%;
        .myUp-top-text{
          width: 18px;
          height: 20px;
          margin-right: 10px;
        }
        .myUp-top-name{
          font-family: PingFangSC-Regular;
          font-size: 16px;
          color: #333333;
          letter-spacing: 0;
          width:300px;
          overflow:hidden;
        }
        .myUp-top-down{
          width: 24px;
          height: 20px;
        }
      }
    }
  }
  .my-upload{
    padding-top:20px;
    .my-upload-title{
      margin-bottom: 10px;
    }
  }
  .myUp-btn{
    float: right;
    margin-top: 30px;
    border-radius: 2px;
    width: 150px;
    height: 34px;
    background: #4098FF;
    border: 1px solid #4098FF;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #FFFFFF;
    letter-spacing: 0;
    line-height: 10px;
  }
  .my-ans{
    margin-top:5px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #777777;
    letter-spacing: 1px;
    line-height: 24px;
    margin-bottom: 15px;
  }
  .teacher-talk{
    display:flex;
    padding-top:26px;
    .teacher-talk-title{
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
    }
    .teacher-talk-num{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #E24700;
      letter-spacing: 0;
    }
  }
  .teacher-talk-conment{
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #333333;
    letter-spacing: 1px;
    line-height: 22px;
    padding-top: 20px;
  }
}
.my-mian-desc{
  margin-left: 30px;
  margin-right: 30px;
}
.point{
  width: 14px;
  height: 14px;
  position: absolute;
  right: 0;
}
.nodownimg{
  width: 36px;
  height: 36px;
  position: absolute;
  right: 3%;
  top: 30%;
}
.headers-img{
  width: 44px;
  height: 44px;
  margin-right: 20px;
  border-radius: 50%;
}
.myanswer{
  display: flex;
  margin-bottom: 15px;
  padding-top: 10px;
  border-top: 1px solid #e5e5e5;
  .myanswer-main{
    width: 100%;
    button{
      width: 150px;
      height: 34px;
      border: 1px solid #F54802;
      border-radius: 4px;
      border-radius: 4px;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #F54802;
      letter-spacing: 0;
      margin-left: auto;
      display: block;
      cursor: pointer;
    }
    .myanswer-main-desc{
      display: flex;
      width: 100%;
      .myanswer-main-name{
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #333333;
      letter-spacing: 1px;
      }
    } 
    .myanswer-main-time{
        opacity: 0.5;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #777777;
        letter-spacing: 1px;
        text-align: right;
        margin-left: auto;
      }
  }
}
.teacher-main{
  display: flex;
  padding-bottom: 20px;
  margin-left: 50px;
  img{
    width: 44px;
    height: 44px;
    border-radius: 50%;
    margin-right: 17px;
  }
  .teacher-main-desc{
    width: 100%;
  }
  .teacher-main-top{
    display: flex;
    width: 100%;
    .teacher-name{
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #333333;
      letter-spacing: 1px;
    }
    .teacher-time{
      opacity: 0.5;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #777777;
      letter-spacing: 1px;
      text-align: right;
      margin-left: auto;
    }
  }
  .teacher-main-end{
    .teacher-talks{
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #777777;
      letter-spacing: 1px;
      line-height: 24px;
    }
  }
}
.showids{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(51,51,51,0.50);
  z-index: 99;
  .showids_main{
    width: 480px;
    height: 450px;
    background: #ffffff;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
    border-radius: 5px;
    .showids_main_title{
      background: url(../../assets/idback.png) no-repeat;
      height: 200px;
      display: flex;
      p{
        color: #ffffff;
        padding-top: 9px;
        text-align: center;
        display: block;
        margin: 0 auto;
        font-family: PingFangSC-Medium;
        font-size: 20px;
        color: #FFFFFF;
        letter-spacing: 0.83px;
        text-align: center;
      }
      img{
        position: absolute;
        right: 0;
        top: 0;
        width: 26px;
        height: 26px;
        margin-top: 10px;
        margin-right: 10px;
        cursor: pointer;
      }
    }
    .showids_main_bottom{
        p{
          text-align: center;
          margin-top: 70px;
          margin-bottom: 70px;
          font-size: 20px;
        }
        .showids_main_button{
          text-align: center;
          button{
            width: 180px;
            height: 38px;
            border-radius: 5px;
            border: 1px solid #3daaff;
            font-size: 16px;
            cursor: pointer;
          }
          .hidedialog{
            background: #ffffff;
            color: #3daaff;
            margin-right: 5px;
          }
          .goinfo{
            background: #3daaff;
            color: #ffffff;
            margin-left: 5px;
          }
        }
      }
  }
}
.checkBack{
  width: 100%;
  height: 100%;
  position: fixed;
  background: rgba(0,0,0,0.50);
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  .checkBackmian{
    width: 380px;
    height: 200px;
    background: #ffffff;
    background: #FFFFFF;
    border-radius: 4px;
    border-radius: 4px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    .chaeckBackheader{
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid #dddddd;
      margin-left: 20px;
      margin-right: 20px;
      img{
        width: 18.4px;
        height: 18.4px;
        position: absolute;
        right: 20px;
        cursor: pointer;
      }
      p{
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #333333;
        letter-spacing: 0;
        text-align: center;
        padding-top: 10px;
        padding-bottom: 10px;
      }
    }
    .sure{
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #333333;
      letter-spacing: 1.12px;
      text-align: center;
      margin-top: 28px;
      margin-bottom: 35px;
    }
    .checkBackbutton{
      text-align: center;
      button{
        width: 120px;
        height: 36px;
        border: 1px solid #28A5FA;
        border-radius: 4px;
        border-radius: 4px;
        font-family: PingFangSC-Medium;
        font-size: 14px;
        color: #239BF9;
        letter-spacing: 0;
        text-align: center;
        cursor: pointer;
      }
    }
  }
}
.live_class:hover{
  background: rgba(61,170,255,0.10);
}
.live_class:hover .bluetitles{
  color: #239EFF;
}
.live_class{
  border-bottom: 1px solid #f0f0f7;
  display: flex;
  padding-top: 21px;
  height: 168px;
  cursor: pointer;
  position: relative;
  .live-flag{
    position: absolute;
    left: 20px;
    top: 30px;
    width: 30px;
    font-size: 12px;
    height: 30px;
    line-height: 30px;
    padding-left: 0px;
    color: #fff;
    -webkit-border-radius: 10px;
    border-radius: 50%;
    background: #f54802;
    overflow: hidden;
    text-align: center;
  }
  .bluetitles{
    width: 420px;
    overflow: hidden;
    white-space: nowrap;
    word-wrap: break-word;
    word-break: break-all;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .isseelive{
    width: 76px;
    height: 20px;
    background-color: #2EBF07;
    border-radius: 10px;
    border-radius: 10px;
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #FFFFFF;
    letter-spacing: 0;
    background-image: url(../../../static/img/livesee.png);
    line-height: 20px;
    background-repeat: no-repeat;
    padding-left: 30px;
    background-position-x: 10px;
    background-position-y: 2px;
  }
  .isrebacklive{
    width: 95px;
    height: 20px;
    background-color: #2EBF07;
    border-radius: 10px;
    border-radius: 10px;
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #FFFFFF;
    letter-spacing: 0;
    background-image: url(../../../static/img/liveback.png);
    line-height: 20px;
    background-repeat: no-repeat;
    padding-left: 30px;
    background-position-x: 10px;
    background-position-y: 1px;
  }
  .live_class_img{
    height: 30px !important;  
    margin-right: 20px;
    margin-top: 10px;
    margin-left: 20px;
    position: absolute;
  }
  .live_class_left{
    margin-right: 38px;
    position: relative;
    width: 100%;
    margin-left: 75px;
    .orige{
      display: inline-block;
      width: 52px;
      height: 20px;
      line-height: 20px;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #FFFFFF;
      letter-spacing: 0;
      background: #F54802;
      border-radius: 2px;
      border-radius: 2px;
      text-align: center;
      margin-right: 10px;
    }
    .blue{
      display: inline-block;
      width: 38px;
      height: 20px;
      line-height: 20px;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #FFFFFF;
      letter-spacing: 0;
      background: #239EFF;
      border-radius: 2px;
      border-radius: 2px;
      text-align: center;
      margin-right: 10px;
    }
    .titles{
      font-family: PingFangSC-Medium;
      font-size: 20px;
      color: #333333;
      letter-spacing: 0;
      margin-top: 10px;
      display: flex;
      align-items: center;
    }
    .desc{
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      letter-spacing: 1px;
      line-height: 24px;
      margin-top: 15px;
      margin-bottom: 15px;
    }
    .data{
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #8A8A8A;
      letter-spacing: 0;
      position: absolute;
      bottom: 20px;
    }
  }
  .live_class_right{
    margin-right: 15px;
    margin-left: auto;
    .live_right_top{
      display: flex;
      align-items: center;
      margin-bottom: 30px;
    }
    .live_right_end{
      display: flex;
      align-items: center;
    }
    img{
      width: 44px;
      height: 44px;
      margin-right: 15px;
      border-radius: 50%;
    }
    .live_teachername{
      .name{
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #333333;
        letter-spacing: 0;
        line-height: 18px;
        width: 54px;
        margin-bottom: 12px;
        white-space: nowrap;
        word-wrap: break-word;
        word-break: break-all;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .type{
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #8A8A8A;
        letter-spacing: 0;
        line-height: 14px;
        width: 56px;
      }
    }
  }
}
.live-icon{
    padding: 0 7px;
    background: url('../../../static/img/icon_live.png');
    margin-left: -4px;
    -webkit-animation: isLiving .6s steps(6) infinite;
    animation: isLiving .6s steps(6) infinite;
}
@keyframes isLiving {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: -108px 0;
  }
}
</style>
