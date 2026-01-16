<template>
  <div>
    <combine-header></combine-header>
    <el-tabs class="message" v-model="selectedTab" @tab-click="onTabChanged">
    <el-tab-pane name="notification">
      <span class="tab" slot="label">
        <el-badge class="news-badge" :hidden="messnumber == 0" :value="messnumber" > 通知 </el-badge>
      </span>
      <p v-show="notificationsState === 'error'">{{notificationsState}}</p>
      <loadingIndicator v-show="messageState === 'loading'"></loadingIndicator>
      <empty-msg v-if="message.length === 0" >
        <p>暂无通知</p>
      </empty-msg>
      <div v-show="messageState === 'loaded'" class="notifications" :key="notification.time" v-for="notification in message"
        @click="showMessage(notification.id,notification.state)" >
        <img v-if="notification.state == 0" src="../../assets/noread.png" alt="">
        <img v-else src="../../assets/isread.png" alt="">
        <p class="notiname">{{notification.title}}</p>
        <p class="date">{{ notification.create_time}}</p>
      </div>
      <div v-show="count > 10" class="changepage">
        <el-pagination @current-change="handleCurrentChange" v-show="count != 0" background layout="prev, pager, next" :total="count"></el-pagination>
      </div>
      <el-dialog class="notice-dialogs" title="通知详情" :visible.sync="dialogTableVisible">
        <div class="messageDesc">
          <p class="messageTitle">{{messageTitle}}</p>
          <p class="messageTime">{{messageTime}}</p>
          <p v-html="messageDesc" class="messageHtml"></p>
        </div>
      </el-dialog>
    </el-tab-pane>
    <el-tab-pane name="message" v-if="isShowSelMessage">
      <span class="tab" slot="label">
        <el-badge class="news-badge" :hidden="smessnumber == 0" :value="smessnumber" > 私信 </el-badge>
      </span>
      <p v-show="notificationsState === 'error'">{{notificationsState}}</p>
      <loadingIndicator v-show="smessageState === 'loading'"></loadingIndicator>
      <empty-msg v-if="smessage.length === 0">
        <p>暂无私信</p>
      </empty-msg>
      <div v-show="smessageState === 'loaded'" class="notifications" :key="notification.time"
        v-for="notification in smessage" @click="showMessagesingle(notification.id,notification.state)" >
        <img v-if="notification.state == 0" src="../../assets/noread.png" alt="">
        <img v-else src="../../assets/isread.png" alt="">
        <p class="notiname">{{notification.content}}</p>
        <p class="date">{{ notification.send_time}}</p>
      </div>
      <div v-show="scount > 10" class="changepage">
        <el-pagination @current-change="handleCurrentChanges" v-show="scount != 0" background layout="prev, pager, next" :total="scount"></el-pagination>
      </div>
      <el-dialog class="notice-dialogs" title="私信详情" :visible.sync="sdialogTableVisible">
        <div class="messageDesc">
          <div class="messageDescTeacher">
            <img :src="smessageHeader" alt="">
            <div class="messageDescTeachername">
              <p>{{smessageName}}</p>
              <div class="messageDescTeacherdesc">
                <p>{{smessageRol}}</p>
                <p class="messageDescTeachertime">{{smessageTime}}</p>
              </div>
            </div>
          </div>
          <p class="smessageHtml">{{smessageDesc}}</p>
        </div>
      </el-dialog>
    </el-tab-pane>
  </el-tabs>
  </div>
</template>
<script>
import * as Api from "../../api/private_msg";
import LoadingIndicator from "../../components/LoadingIndicator";
import EmptyTemplate from "../../components/EmptyTemplate";
import { mapState, mapActions } from "vuex";
import dateFormat from "../../helper/dateFormat";
import CombineHeader from "../../components/CombineHeader.vue";
export default {
  data() {
    return {
      sendContent: "",
      notificationPageSize: 0,
      notificationPageCount: 0,
      selectedTab: "notification",
      isShowSelMessage: true,
      message:{},
      messageState:"loaded",
      dialogTableVisible:false,
      count:0,
      messageTitle:"",
      messageTime:"",
      messageDesc:"",
      smessage:{},
      smessageState:"loaded",
      sdialogTableVisible:false,
      scount:0,
      smessageTitle:"",
      smessageTime:"",
      smessageDesc:"",
      smessageHeader :"",
      smessageName :"",
      smessageRol :"",
      messnumber:0,
      smessnumber:0
    };
  },
  components: {
    "empty-msg": EmptyTemplate,
    loadingIndicator: LoadingIndicator,
    "combine-header": CombineHeader
  },
  mounted() {
    document.title = '我的通知'
    this.getMessage()
    this.getMessages()
  },
  watch: {
    privateMessages() {
      if (this.selectedTab === "message") {
        const messageContainer = document.getElementById("messageContainer");
        setTimeout(() => {
          messageContainer.scrollTop = messageContainer.scrollHeight;
        }, 555);
      }
    }
  },
  computed: {
    ...mapState({
      notificationsState: state => state.course.systemMessages_state,
      notifications: state => state.course.systemMessages,
      privateMessages: state => state.course.privateMessages,
      currentProjectID: state => state.course.currentProjectID,
      currentContactID: state => state.course.currentContactID,
    }),
  },
  filters: {
    formatDate(value) {
      return dateFormat(value, "YYYY-MM-DD HH:mm");
    },
    FormatDateToMinute(value) {
      return dateFormat(value, "HH:mm");
    }
  },
  methods: {
    ...mapActions([ "renderMenus", "changeNews" ]),
    onTabChanged(tab, event) {
      if (tab.name === "message") {
        document.title = '我的私信'
      } else {
        document.title = '我的通知'
      }
      this.$forceUpdate()
    },
    showMessage(id,state) {
      if (state == 0) {
        this.changeNews()
        this.messnumber = this.messnumber - 1
        this.$forceUpdate()
      }
      Api.modifyMessageSeeState(id).then(res => {
          if (res.data.res_code == 1) {
            this.dialogTableVisible = true
            for (let i = 0; i < this.message.length; i++) {
              if (this.message[i].id == id) {
                this.messageTitle = this.message[i].title
                this.messageTime = this.message[i].create_time
                this.messageDesc = this.message[i].content
                this.message[i].state = 1
              }
            }
          }
        })
    },
    showMessagesingle(id,state) {
      if (state == 0) {
        this.changeNews()
        this.smessnumber = this.smessnumber - 1
        this.$forceUpdate()
      }
      Api.modifySeeState(id).then(res => {
        if (res.data.res_code == 1) {
          this.sdialogTableVisible = true
          for (let i = 0; i < this.smessage.length; i++) {
            if (this.smessage[i].id == id) {
              this.smessageHeader = this.smessage[i].head_img_url
              this.smessageName = this.smessage[i].realname
              this.smessageRol = this.smessage[i].role_name
              this.smessageTime = this.smessage[i].send_time
              this.smessageDesc = this.smessage[i].content
              this.smessage[i].state = 1
            }
          }
        }
      })
    },
    getMessage(){
      Api.getMessageListWeb().then(res => {
        if (res.data.res_code == 1) {
          this.message = res.data.data.list
          this.count = res.data.data.count
          this.messnumber = res.data.data.uncheck_num
        }
      })
    },
    getMessages(){
      Api.getPMsgListWeb().then(res => {
        if (res.data.res_code == 1) {
          this.smessage = res.data.data.list
          this.scount = res.data.data.count
          this.smessnumber = res.data.data.uncheck_num
        }
      })
    },
      handleCurrentChange(val) {
        this.currentPage = val;
        Api.getMessageListWeb(val).then(res => {
          if (res.data.res_code == 1) {
            this.message = res.data.data.list
            this.count = res.data.data.count
            this.$forceUpdate()
          }
        })
      },
      handleCurrentChanges(val) {
        this.currentPage = val;
        Api.getPMsgListWeb(val).then(res => {
          if (res.data.res_code == 1) {
            this.smessage = res.data.data.list
            this.scount = res.data.data.count
            this.$forceUpdate()
          }
        })
      }
  }
};
</script>
<style>
 .notice-dialogs .el-dialog__header {
    border-bottom: 1px solid #dddddd;
    text-align: center;
  }
  .notice-dialogs .el-dialog{
    width: 640px;
  }
  .notice-dialogs .el-dialog__close{
    font-size: 28px;
    line-height: 22px;
  }
  .news-badge .el-badge__content.is-fixed{
    right: 0px !important;
  }
  .is-focus{
    box-shadow: none !important
  }
</style>
<style lang="less" >
.tab:hover{
  color: #239eff;
}
.message {
  // tabs
  width: 810px;
  margin: 0 auto;
  padding-top: 50px;
  .el-tabs__header {
    padding-top: 18px;
    margin: 0px;
  }
  .el-tabs__item {
    height: auto;
    line-height: 0px;
    margin-bottom: 20px;
  }
  .el-tabs__content {
    overflow: visible;
  }
  .el-tabs__active-bar {
    background-color: #3DAAFF ;
  }
  .tab {
    padding-bottom: 20px;
    font-size: 18px;
    line-height: 0px !important;
    letter-spacing: 1px;
    color: #141111;
    padding-left: 24px;
    padding-right: 24px;
  } // notifications
  .notification {
    cursor: pointer;
    display: flex;
    border-bottom-width: 1px;
    border-bottom-color: #f0f0f7;
    border-bottom-style: solid;
    padding-top: 14px;
    padding-bottom: 14px;
    .date {
      font-size: 14px;
      line-height: 25px;
      color: #757575;
      align-self: flex-end;
      margin-left: auto;
      opacity: 0.5;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      letter-spacing: 0.88px;
      text-align: center;
    }
    .markRead {
      margin-top: 5px;
      align-self: flex-end;
    }
    p{
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
    }
    /deep/.el-badge{
      margin-right: 6px;
    }
    .hidecontent{
      width: 80%;
    }
  } 
  .changepage{
    text-align: center;
    margin-top: 50px;
  }
  .messageContainer {
    height: 505px;
    overflow: auto;
  } // messages
  .message {
    display: flex;
    flex-direction: column;
    padding-top: 50px;
    .date {
      align-self: center;
      font-size: 14px;
      line-height: 16px;
      color: #999999;
    }
  }
  .sendBox {
    margin-top: 50px;
    margin-bottom: 2rem;
    font-size: 16px;
    .el-input__inner {
      height: 42px;
    }
    .el-input__inner:focus {
      border-color: #63758f;
    }
    .el-input-group__append {
      border: 0px;
      height: 42px;
      width: 100px;
      background-color: #63758f;
      font-size: 16px;
      line-height: 22px;
      letter-spacing: 2px;
      color: #ffffff;
    }
    .el-button {
      height: 42px;
      width: 100px;
      margin: auto;
    }
  }
  .messageDesc{
    padding-left: 20px;
    padding-right: 20px;
    .messageTitle{
      font-family: PingFangSC-Medium;
      font-size: 20px;
      color: #333333;
      letter-spacing: 0;
      text-align: center;
      line-height: 28px;
    }
    .messageTime{
      opacity: 0.5;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      letter-spacing: 0.88px;
      text-align: center;
      padding-top: 15px;
      padding-bottom: 20px;
    }
    .messageHtml{
      letter-spacing: 0;
      line-height: 30px;
      padding-top: 20px;
      font-size: 16px !important;
      p{
        font-size: 16px !important;
      }
      span{
        font-size: 16px !important;
      }
      a{
        font-size: 16px !important;
      }
    }
    .messageDescTeacher{
      display: flex;
      img{
        width: 48px;
        height: 48px;
        margin-right: 20px;
      }
      .messageDescTeachername{
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #333333;
        letter-spacing: 0;
        width: 100%;
        p{
          margin-bottom: 5px;
        }
        .messageDescTeacherdesc{
          opacity: 0.5;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
          display: flex;
          width: 100%;
          .messageDescTeachertime{
            margin-left: auto;
          }
        }
      }
    }
  }
  .smessageHtml{
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    line-height: 30px;
    padding-top: 20px;
  }
  .notifications{
    cursor: pointer;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    padding-top: 21px;
    padding-bottom: 21px;
    align-items: center;
    p{
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
    }
    img{
      width: 20px;
      height: 18px;
      margin-right: 10px;
    }
    .notiname{
      width: 70%;
    }
    .date{
      font-size: 14px;
      color: #757575;
      margin-left: auto;
    }
  }
}
</style>