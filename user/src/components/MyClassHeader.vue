<template>
  <div class="header">
    <div  class="header-middle">
      <div class="logo" @click="goHome" v-if="hc">
        <img style="height: 40px;margin-left:10px;" src="../assets/hc/hc-logo.png" />
        <div class="logo-title">
          <div style="display:flex">
              <p style="font-family: Microsoft Yahei;font-size: 20px;color: #474C63;">联盟学习中心</p>
          </div>
        </div>
      </div>
      <div v-else class="logo" @click="goHome">
        <img style="width: 50px; border-radius:35px" :src="info&&info.img_url" />
        <div class="logo-title">
          <div style="display:flex">
            <p style="font-family: PingFangSC-Regular;font-size: 22px;color: #474C63;letter-spacing: 0;text-align: center;"> {{info&&info.platform_name ? info.platform_name : '浙江医院'}} | 学习中心</p>
          </div>
        </div>
      </div>
      <div class="middle-left">
        <!-- <img
          v-if="seenumber == 0"
          class="messages"
          style="margin-right: 30px;"
          @click="goMessage"
          src="../assets/message.png"
          alt
        />
        <el-badge style="margin-right: 30px;" v-else :value="seenumber">
          <img class="messages" @click="goMessage" src="../assets/message.png" alt />
        </el-badge> -->
        <div class="header-img" v-if="islogin" @mouseout="handlehide" @mouseover="hadleout">
          <img :src="this.form.imgUrl" />
          <div class="popup" v-if="isshow" >
            <a href="index#/my-starts/course">
              <p class="down-item-sty" style="margin-bottom:0">我的培训</p>
            </a>
            <el-badge class="isAready" v-if="isRedDot" is-dot>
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
  </div>
</template>
<script>
import axios from "axios";
import api from "../api/config";
import * as types from "../store/types";
import { logOut } from "../api/logout";
import * as CurriculumAPIs from "../api/my_curriculum";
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
      name: "",
      isAllBuy: false,
      productName: [],
      isRedDot: false,
      seenumber: 0,
      productid:0,
      producttype:'product'
    };
  },
  methods: {
    ...mapActions([ "userIsBuy", "changeProductx" ]),
    getDomainInfo(){
      api.post("user/getDomainInfo", { domain: geDomain() }).then(res => {
        if(res.data.res_code === -11){
              window.location.href = '/stop'
        }
        if(res.data.res_code == 1){
          this.info = res.data.data
          localStorage.setItem("MechanismIds", res.data.data.id)
          this.queryUserInfo(res.data.data.id);
          this.getUserCur();
          if(!this.info.img_url) this.info.img_url = headDefultImg
        }
      })
    },
    setTimeDays(dateStr, type, timeValue){
      const startTime = new Date(dateStr);
      const nowCurrentTime = new Date().getTime();
      let endtime = 0;
      const fullDay = startTime.getUTCDate();
      if(type === '年'){
        startTime.setDate(fullDay + timeValue*365)
        endtime = startTime;
      }
      if(type === '月'){
        startTime.setDate(fullDay + timeValue*31)
        endtime = startTime;
      }
      if(type === '日'){
        startTime.setDate(fullDay + timeValue)
        endtime = startTime;
      }
      const endCurrentTime = endtime.getTime();
      if(endCurrentTime <= nowCurrentTime) return '已过期'
      else{
        const cha = endCurrentTime - nowCurrentTime;
        const days = Math.ceil(cha / (24 * 3600 * 1000));
        return '剩余' + days + "天"
      }
    },
    setTexts(t){
       if(t.state === 0) return '已冻结'
       else if(t.type == "product"){
          if(t.validity_term_state == "0") return '永久有效'
          else {
            return this.setTimeDays(t.buy_time, t.validity_term_unit, +t.validity_term_value)
          }
        }else return '永久有效'
    },
    /**
     * 判断是否有token，改变登录状态
     */
    getlogin() {
      var me = getCookies("met_web_token");
      if (me) {
        this.islogin = true;
      }
    },
    /**
     *发送请求，获取用户个人信息
     */
    queryUserInfo(organization_id) {
      api.post("user/getUsreDetail", {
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
            setCookies('integrated',res.data.data.integrated)
            this.form.imgUrl = m.head_img_url ? decodeURIComponent(m.head_img_url) : "//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529170335.png";
            if (m.integrated == false) {
              this.isRedDot = true
            }
          }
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
        window.location.href = "/";
      });
    },
    handleChange(v) {
      this.changeProductx(parseInt(v))
      setCookies("PRODUCTID", parseInt(v));
      if (v.charAt(v.length - 1) == "t") {
        setCookies("livetype", 'product');
        if (this.$route.name != "singleLive") {} 
        else {
          this.$router.push({
            name: "course"
          });
        }
      } else {
        setCookies("livetype", 'live');
        if (this.$route.name == "singleLive") {} 
        else {
          this.$router.push({
            name: "singleLive"
          });
        }
      }
    },
    goHome() {
      window.location.href = "/";
    },
    getUserCur() {
      CurriculumAPIs.getUserCurrim().then(res => {
        if (res.data.data == "") {
          this.userIsBuy(0)
          this.isAllBuy = false;
        } else {
          this.userIsBuy(1)
          this.isAllBuy = true;
          this.productName = res.data.data;
          if (getCookies("PRODUCTID")) {
            this.value = getCookies("PRODUCTID");
            for (let i = 0; i < res.data.data.length; i++) {
              if (res.data.data[i].id == getCookies("PRODUCTID")) {
                if (getCookies("livetype") == "live") {
                    this.name = res.data.data[i].title;
                    this.$router.push({ name:"singleLive" })
                } else {
                  if (res.data.data[i].type == "product") {
                    this.name = res.data.data[i].title;
                    break;
                  }
                }
              }
            }
          } else {
            this.value = res.data.data[0].id;
            setCookies("PRODUCTID", res.data.data[0].id);
            window.location.reload();
          }
        }
      });
    },
    goMyself() {
      window.location.href = "/index#/personal-info";
    },
    goMessage() {
      window.location.href = "/index#/message";
    },
    getClassname(id,type,lock,comment) {
      if (id == this.productid && type == this.producttype) {
        if (lock == 1) {
          return ' class_select'
        }else{
          if (comment == 0) {
            return ' class_isok'
          }else{
            return ' class_finish'
          }
        }
      }else{
        if (lock == 1) {
          return 'class_select'
        }else{
          if (comment == 0) {
            return 'class_isok'
          }else{
            return 'class_finish'
          }
        }
      }
    }
  },
  computed: {
    ...mapState({
      user_info: state => state.auth.userInfo,
      newMsg: state => state.auth.newMsg
    }),
    hc(){
      return geDomain() == 'hc' || geDomain() == 'alliancebrh'
    }
  },
  mounted() {
    this.getlogin();
    this.getDomainInfo();
    this.productid = getCookies("PRODUCTID")
    this.producttype = getCookies("livetype")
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
  /* background: #ffffff; */
  /* border: 1px solid #eeeeee; */
  margin: 0 auto;
  /* box-shadow: 0 3px 5px rgba(0, 0, 0, 0.08); */
  background: #fff;
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
}
.header .header-middle {
  height: 90px;
  display: flex;
  align-items: center;
  margin: 0 auto;
  width: 1200px;
  min-width: 1200px;
}
.header .header-alin-middle {
  width: 520px;
  margin-right: 300px;
}
.header .header-alin-middle a {
  font-size: 16px;
}
.header .header-alin-middle .islink {
  margin-bottom: 50px;
  padding-left: 56px;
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
  /* margin-right: 20px; */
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
.popup h4:hover {
  color: #239eff;
}
.logo-title {
  float: right;
  margin-left: 15px;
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
.classNo {
  width: 100%;
  height: 45px;
  background: #fcf6e5;
}
.classNo p {
  text-align: center;
  line-height: 45px;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #eb834f;
  letter-spacing: 0.32px;
}
/deep/.el-badge__content.is-fixed.is-dot {
  left: -16px;
  top: 0;
}
.isAready {
  cursor: pointer;
}
/deep/ .isAready .el-badge__content.is-fixed.is-dot{
  top: 8px;
}
.logo {
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-right: auto;
}
.messages {
  width: 18px;
  cursor: pointer;
}
.class_finish{
  background: url(../assets/classisfinish.png) no-repeat;
  background-size: 18.8px;
  background-position-y: 8px;
  margin-left: 16.1px;
  padding: 0 30px;
}
.class_isok{
  background: url(../assets/classisok.png) no-repeat;
  background-size: 18.8px;
  background-position-y: 8px;
  margin-left: 16.1px;
  padding: 0 30px;
}
.class_select{
  background: url(../assets/classselect.png) no-repeat;
  background-size: 18.8px;
  background-position-y: 8px;
  margin-left: 16.1px;
  padding: 0 30px;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #b4b4b4 !important;
  letter-spacing: 0;
}
.colorblue{
  color: #239eff;
}
</style>
