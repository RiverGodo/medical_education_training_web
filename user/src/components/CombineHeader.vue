<template>
  <div class="header">
    <div class="header-middle">
      <div class="logo" @click="goHome" v-if="hc">
        <img style="height: 40px;margin-left:10px;" src="../assets/hc/hc-logo.png" />
        <div class="logo-title">
          <div style="display:flex">
              <p style="font-family: Microsoft Yahei;font-size: 20px;color: #474C63;">联盟学习中心</p>
          </div>
        </div>
      </div>
      <div v-else class="logo" @click="goHome">
        <img style="width: 70px;border-radius:35px" :src="info&&info.img_url" />
        <div class="logo-title">
          <div style="display:flex">
              <p style="font-family: Microsoft Yahei;font-size: 20px;color: #474C63;"> {{info&&info.platform_name ? info.platform_name : '浙江医院'}}</p>
          </div>
        </div>
      </div>
      <div @mouseout="handlehide" class="header-alin-middle">
        <div class="islink"><a href="/">首页</a></div>
        <div class="islink"><a href="/classRoom">培训课程</a></div>
        <div v-if="!hc" class="islink"><a href="/newsDetial">最新动态</a></div>
        <div v-if="!hc" class="islink"><a href="/aboutUs">关于我们</a></div>
      </div>
      <div class="middle-left">
        <img style="margin-right: 30px;" v-if="newMsg == 0" class="messages" @click="goMessage" src="../assets/message.png" alt="">
        <el-badge style="margin-right: 30px;" v-else :value="newMsg">
          <img class="messages" @click="goMessage" src="../assets/message.png" alt="">
        </el-badge>
        <div class="header-img" v-if="islogin" @mouseover="hadleout" @mouseout="handlehide">
          <img :src="this.form.imgUrl" alt>
          <div class="popup" v-if="isshow">
            <a v-if="isAlready" href="index#/my-starts/course">
              <p class="down-item-sty" style="margin-bottom:0">我的培训</p>
            </a>
            <el-badge class="isAready" v-if="isRedDot" is-dot >
              <p class="down-item-sty" style="margin:0;" @click="goMyself()">个人中心</p>
            </el-badge>
            <a v-else href="/index#/personal-info">
              <p class="down-item-sty">个人中心</p>
            </a>
            <a><p class="down-item-sty" style="cursor:pointer" @click="handlelogout">退出账号</p></a>
          </div>
        </div>
        <div class="header-right" v-else>
          <span class="login-text has-left-margin"><a href="/login">注册</a></span>
          <span class="spliter">/</span>
          <span class="login-text2"><a href="/login">登录</a></span>
        </div>
      </div>
    </div>
    <div class="classNo" v-if="isRedDot && routename == ''">
      <p>提醒：需通过实名认证才可看课和颁发证书，请尽快完成认证~</p>
    </div>
  </div>
</template>
<script>
import api from "../api/config";
import * as types from "../store/types";
import { logOut } from "../api/logout";
import { mapState, mapActions } from "vuex";
import headDefultImg  from '../assets/hospital.jpg'
import geDomain from '../api/geDomain';
export default {
  data() {
    return {
      info: null,
      islogin: false,
      isshow: false,
      form: { imgUrl: "" },
      isRedDot:false,
      isAlready:true,
      routename:"",
      seenumber:0
    };
  },
  methods: {
    /**
     * 判断是否有token，改变登录状态
     */
    getlogin() {
      var me = getCookies("met_web_token");
      if (me) {
        this.islogin = true;
      }
    },
    getDomainInfo(){
      api.post("user/getDomainInfo", { domain: geDomain() }).then(res => {
        if(res.data.res_code === -11){
              window.location.href = '/stop'
        }
        if(res.data.res_code == 1){
          this.info = res.data.data
          localStorage.setItem("MechanismIds", res.data.data.id)
          this.queryUserInfo(res.data.data.id);
          if(!this.info.img_url) this.info.img_url = headDefultImg
        }
      })
    },
    /**
     *发送请求，获取用户个人信息
     */
    queryUserInfo(organization_id) {
      api
        .post("user/getUsreDetail", {
          token: getCookies("met_web_token"),
          organization_id,
          from: "web"
        })
        .then(res => {
          if (res.data.res_code == -1 || res.data.res_code == -45 || res.data.res_code == -992 || res.data.res_code == -991 || res.data.res_code == -990) {
            window.location.href = "/login";
          } else {
            var m = res.data.data;
            this.seenumber = m.new_msg
            setCookies("new_msg",m.new_msg)
            this.form.imgUrl = m.head_img_url ? decodeURIComponent(m.head_img_url) : "//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529170335.png";
            if (m.integrated == false) {
              this.isRedDot = true
            }
            if (m.have_product == false) {
              this.isAlready = false
            }
          }
          this.getUserInfo();
        })
    },
    /**
     * 鼠标移动到头像上显示级联标签
     */
    hadleout() {
      this.isshow = true;
    },
    /**
     * 鼠标移出隐藏级联标签
     */
    handlehide() {
      this.isshow = false;
    },
    /**
     * 退出账号，清除token
     */
    handlelogout() {
      logOut().then(res => {
        delCookies();
        window.location.href = '/'
      });
    },
    goMyself(){
      window.location.href = "/index#/personal-info"
    },
    goHome(){
      window.location.href = '/'
    },
    goMessage(){
      window.location.href = "/index#/message"
    },
    ...mapActions(["getUserInfo"])
  },
  computed: {
    ...mapState({ newMsg: state => state.auth.newMsg }),
    hc(){
      return geDomain() == 'hc' || geDomain() == 'alliancebrh'
    }
  },
  mounted() {
    this.getDomainInfo()
    this.getlogin();
    if (this.$route.path == "/message") {
      this.routename = this.$route.path
    }
  }
};
</script>
<style lang = "less" scoped>
.down-item-sty{
  padding: 8px;
  font-family: "Microsoft Yahei";
  font-size: 16px;
  letter-spacing: 0;
  font-weight: 700;
}
* {
  margin: 0;
  padding: 0;
}
a {
  text-decoration: none;
  color: #141111;
}
a:visited {
  color: #141111;
}
.header {
  height: 90px;
  width: 100%;
  min-width: 1200px;
  box-sizing: border-box;
  z-index: 900;
  background: #ffffff;
  border: 1px solid #eeeeee;
  margin: 0 auto;
  box-shadow: 0 3px 5px rgba(0,0,0,.08);
}
.header .header-middle {
  height: 90px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  width: 1200px;
  min-width: 1200px;
}
.header .header-alin-middle a {
  font-size: 16px;
}
.header .header-alin-middle .islink {
  margin-bottom: 50px;
  padding-right: 56px;
  height: 90px;
  display: table-cell;
  vertical-align: middle;
}
.header .header-right {
  float: right;
  min-width: 32px;
  cursor: pointer;
  font-size: 16px;
  color: #141111;
  display: table-cell;
  vertical-align: middle;
}
.header .header-right .has-left-margin {
  float: right;
}
.header .header-right .spliter {
  float: right;
}
.header .header-right .login-text2 {
  margin-left: 30px;
  float: right;
  min-width: 32px;
  cursor: pointer;
  font-size: 16px;
  color: #141111;
}
.header .header-middle .middle-left {
  display: flex;
  align-items: center;
}
.container {
  width: 100%;
  position: relative;
  top: -90px;
}
.header-img {
  position: relative;
  margin-right: 20px;
}
.header-img img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  float: right;
}
.popup {
  width: 140px;
  border: 1px solid #eeeeee;
  text-align: center;
  background: #ffffff;
  border-radius: 5px;
  position: absolute;
  z-index: 9999;
  top: 50px;
  box-shadow: -3px 3px 10px #ccc;
  left: -50px;
}
.popup h4 {
  margin: 20px 0;
}
.popup h4:hover{
  color:#239eff;
}
.logo-title {
  float: right;
  margin-left: 10px;
}
.logo-title h2 {
  font-family: PingFangSC-Medium;
  font-size: 22px;
  color: #474c63;
  letter-spacing: 0;
  text-align: center;
  text-align: left;
}
.logo-title p {
  font-family: PingFangSC-Regular;
  font-size: 13px;
  color: #999999;
  letter-spacing: 0;
  text-align: left;
}
.classNo{
  width: 100%;
  height: 45px;
  background: #FCF6E5;
}
.classNo p{
  text-align: center;
  line-height: 45px;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #EB834F;
  letter-spacing: 0.32px;
}
/deep/.el-badge__content.is-fixed.is-dot{
    left: -16px;
    top: 0;
}
/deep/ .isAready .el-badge__content.is-fixed.is-dot{
  top: 8px;
}
.isAready{
  cursor: pointer;
}
.logo{
  cursor: pointer;
  display: flex;
  align-items: center;
}
.messages{
  width: 18px;
  cursor: pointer;
}
.islink{
  a{
    display: block;
    width: 100px;
    text-align: center;
    -webkit-border-radius: 100px;
    border-radius: 100px;
    height: 28px;
    line-height: 28px;
    -webkit-transition: background-color 0.4s, color 0.4s;
    transition: background-color 0.4s, color 0.4s;
  }
  a:hover{
    color: #239bf9;
  }
  a:before{
    -webkit-transition-timing-function: cubic-bezier(0.2, 1, 0.3, 1);
    transition-timing-function: cubic-bezier(0.2, 1, 0.3, 1);
  }
}
</style>
