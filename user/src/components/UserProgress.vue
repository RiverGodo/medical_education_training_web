<template>
<div>
   <div class="ersonal-header">
    <div class="user-head">
      <img style="border:2px solid #ffffff" :src="this.headerUrl" />
    </div>
    <div class="user-middle">
      <p class="title-name">Hi～{{ nickName }}</p>
      <p v-if="realtitle" class="title-now">
        你{{isForSale ? '已报名' : '正在学习'}}《{{ realtitle }}》
        <span v-if="!isForSale&&all_validity_term_value&&setShow(all_validity_term_value)">
          <span style="color: #999;" v-if="all_validity_term_value">当前课程将在
          <span style="color: red;">{{all_validity_term_value}}</span>后失效</span>
        </span>
        <span style="color: #999;" v-else-if="all_validity_term_value&&!isForSale">当前课程已过期</span>
      </p>
      <div v-if="!isForSale">
        <div v-show="this.$route.name != 'singleLive'" class="title-person">
          <div class="title-person-cop"><p>完成率</p></div>
          <div v-show="rate1" class="title-person-single">
            <img :src="single1" alt="" />
            <p class="title-person-single-type">在线直播</p>
            <p class="title-person-single-percen">{{rate1}}</p>
          </div>
          <div v-show="rate2" class="title-person-single">
            <img :src="single2" alt="" />
            <p class="title-person-single-type">线上培训</p>
            <p class="title-person-single-percen">{{rate2}}</p>
          </div>
          <div v-show="rate3" class="title-person-single">
            <img :src="single3" alt="" />
            <p class="title-person-single-type">作业</p>
            <p class="title-person-single-percen">{{rate3}}</p>
          </div>
          <div v-show="rate4" class="title-person-single">
            <img :src="single4" alt="" />
            <p class="title-person-single-type">线下培训</p>
            <p class="title-person-single-percen">{{rate4}}</p>
          </div>
          <div v-show="rate5" class="title-person-single">
            <img :src="single5" alt="" />
            <p class="title-person-single-type">课程评价</p>
            <p class="title-person-single-percen">{{rate5}}</p>
          </div>
        </div>
      </div>
      <!-- <p class="title-percen">
        培训已完成<span style="color: #4098FF;">{{percen}}</span>，抓紧时间继续学习吧～
      </p>
      <p v-if="lastTime != ''" class="title-time">上次学习时间：{{lastTime}}</p> -->
    </div>
    <div class="user-right">
      <div class="user-right-left"><p>课程</p></div>
      <el-select v-model="name" @change="handleChange" style="width: 300px;">
        <el-option
          v-for="item in productName"
          :key="item.index"
          :label="item.title"
          :value="item.id + item.type"
          :class="
            getClassname(item.id, item.type, item.is_lock, item.is_comment)
          "
          style="display: flex;align-items:center;padding: 0 12px;"
          :disabled="
            item.is_lock == 1 ||
              setTexts(item) == '已过期' ||
              setTexts(item) == '已冻结'
          "
        >
          <img v-if="item.is_lock == 1" style="width: 16px;height: 16px;margin-right: 10px;" :src="lock" alt="">
          <img v-else-if="item.is_comment == 1" style="width: 16px;height: 16px;margin-right: 10px;" :src="finsh" alt="">
          <!-- <img v-show="setTexts(item) == '已过期'" style="width: 16px;height: 16px;margin-right: 10px;" :src="nosee" alt=""> -->
          <img v-else style="width: 16px;height: 16px;margin-right: 10px;" :src="noselect" alt="">
          <!-- <img v-else style="width: 16px;height: 16px;margin-right: 10px;" :src="ongoing" alt=""> -->
          <span class="option-title">{{ item.title }}</span>
          <span
            style=" color: #8492a6; font-size: 13px;margin-left: 5px;"
            v-text="setTexts(item)"
          ></span>
        </el-option>
      </el-select>
    </div>

   
  </div>
  <div v-if="isForSale" class="for-sale-view">
    <img class="course-tips" :src="tipImg"/>
    <div v-if="saleInfo">温馨提示：{{saleInfo}}</div>
    <div v-else>温馨提示：当前课程暂未开放学习</div>
  </div>
  <div v-else class="overall">
    <div class="overall-left">
      <p>总体</p>
      <p>进度</p>
    </div>
    <div class="overall-middle">
      <div class="overall-middle-top">
        <div :style="{'width': percen}" class="overall-middle-top-single">

        </div>
      </div>
      <div class="overall-middle-end">
        <p>培训已完成</p>
        <p class="percent">{{percen}}</p>
        <p>，抓紧时间继续学习吧！</p>
        <p class="overall-middle-end-right">上次学习时间：{{changeTimes(lastTime)}}</p>
      </div>
      
    </div>
    <div class="overall-right">
       <div v-if="jumpid" class="btn-container el-row is-justify-end el-row--flex">
      <el-button v-if="isAllBuy" @click="startStudy">继续学习</el-button>
      <el-button v-else @click="signUp">立即报名</el-button>
    </div>
    <div v-else class="btn-container el-row is-justify-end el-row--flex">
      <el-button @click="startStudy">开始学习</el-button>
    </div>
    </div>
  </div>
</div>
 
</template>
<script>
import * as CurriculumAPIs from "../api/my_curriculum";
import { mapState, mapGetters, mapActions } from "vuex";
import moment from "moment"
import single1 from "../assets/course/single1.png";
import single2 from "../assets/course/single2.png";
import single3 from "../assets/course/single3.png";
import single4 from "../assets/course/single4.png";
import single5 from "../assets/course/single5.png";
import finsh from "../assets/progress/finish.png";
import lock from "../assets/progress/lock.png";
import nosee from "../assets/progress/nosee.png";
import noselect from "../assets/progress/noselect.png";
import ongoing from "../assets/progress/ongoing.png";
import defaultHeader from "../assets/img/icon/default-header.jpg";
import tipImg from '../assets/course-tips.png'

export default {
  data() {
    return {
      tipImg,
      saleInfo: '',
      isForSale: false,
      headerUrl: "",
      nickName: "",
      percen: "",
      lastTime: "",
      isAllBuy: false,
      liveUrl: "",
      jumpid: 0,
      single1,
      single2,
      single3,
      single4,
      single5,
      finsh,
      lock,
      nosee,
      noselect,
      ongoing,
      name: "",
      productName: [],
      realtitle:"",
      all_validity_term_value: '',
      rate1:"",
      rate2:"",
      rate3:"",
      rate4:"",
      rate5:""
    };
  },
  methods: {
    changeTimes(lastTime) {
      // console.log(lastTime);
      return moment().format('YYYY/MM/DD HH:mm',lastTime)
    },
    getUserinfo() {
      if (getCookies("head_img_url")) {
        this.headerUrl = decodeURIComponent(getCookies("head_img_url"));
      } else {
        this.headerUrl = defaultHeader;
      }
      if (localStorage.getItem("nick_name")) {
        this.nickName = localStorage.getItem("nick_name");
      } else {
        this.nickName = "未命名";
      }
    },
    getData() {
      if (this.$route.name == "singleLive") {
        CurriculumAPIs.myLiveDetail().then(res => {
          if (res.data.res_code == 1) {
            this.renderMenus(res);
            this.percen = res.data.data.rate;
            this.liveUrl = res.data.data.last_study_live_catalog_url;
            this.$forceUpdate();
          }
        });
      } else {
        CurriculumAPIs.myProductDetail().then(res => {
          if (res.data.res_code == 1) {
            this.renderMenus(res);
            this.lastTime = res.data.data.product_last_study_time;
            this.jumpid = res.data.data.last_study_curriculum_id;
            this.percen = res.data.data.rate;
            this.rate1 = res.data.data.live_rate
            this.rate2 = res.data.data.online_rate
            this.rate3 = res.data.data.hw_rate
            this.rate4 = res.data.data.offline_rate
            this.rate5 = res.data.data.comment_rate
            const { warn_state, warn_content, will_sale_info } = res.data.data.product_base_info[0]
            this.saleInfo = will_sale_info
            this.$forceUpdate();
            if(warn_state&&warn_content&&res.data.data.product_warn_state === 0){
              const { title, description } = JSON.parse(warn_content)
              const h = this.$createElement;
              this.$msgbox({
                title, 
                message: h('p', {style: {textAlign: 'left'}}, description),
                confirmButtonText: '好的，知道了',
                confirmButtonClass: 'confirm-btn',
                center: true,
                callback: action => {
                  PostData('product/modifyWarnState', {product_id: +getCookies("PRODUCTID")})
                }
              });
            }
          } else if (res.data.res_code == -990) {
            alert("登录过期，请重新登录！");
            window.location.href = "/login";
          }
        });
      }
      if (this.allBuy == 0) {
        this.isAllBuy = false;
      } else {
        this.isAllBuy = true;
      }
    },
    /**
     * 开始学习
     * @param {object} event - 事件.
     */
    startStudy(event) {
      if (getCookies("integrated") == "true") {
        if (this.$route.name == "singleLive") {
          window.open(this.liveUrl);
        } else {
          if (this.jumpid && this.jumpid != "null") {
            this.$config.sendLogTypes(1);
            window.open(
              `/course-detail?curid=${this.jumpid}&product_id=${getCookies(
                "PRODUCTID"
              )}`
            );
          } else {
            window.open(
              `/course-detail?curid=0&product_id=${getCookies("PRODUCTID")}`
            );
          }
        }
      } else {
        this.$message("请先完善个人信息！");
      }
    },
    signUp() {
      window.location.href = "/classRoom";
    },
    handleChange(v) {
      console.log(v,'OKKM');
      this.getUserCur()
      this.changeProductx(parseInt(v));
      setCookies("PRODUCTID", parseInt(v));
      if (v.charAt(v.length - 1) == "t") {
        setCookies("livetype", "product");
        if (this.$route.name != "singleLive") {
           this.$router.push({
            name: "course",
            query: {}
          });
          this.$forceUpdate()
        } else {
          console.log(this.$route,'this.$route');
          this.$router.push({
            name: "course"
          });
        }
      } else {
        setCookies("livetype", "live");
        if (this.$route.name == "singleLive") {
          console.log(2);
          this.$forceUpdate()
        } else {
          this.$router.push({
            name: "singleLive"
          });
        }
      }
    },
    getUserCur() {
      console.log('getUserCur');
      CurriculumAPIs.getUserCurrim().then(res => {
        if (res.data.data == "") {
          this.userIsBuy(0);
          this.isAllBuy = false;
        } else {
          this.userIsBuy(1);
          this.isAllBuy = true;
          this.productName = res.data.data;
          if (getCookies("PRODUCTID")) {
            this.value = getCookies("PRODUCTID");
            for (let i = 0; i < res.data.data.length; i++) {
              if (res.data.data[i].id == getCookies("PRODUCTID")) {
                // console.log(res);
                if (getCookies("livetype") == "live") {
                  this.name = res.data.data[i].title;
                  this.realtitle = res.data.data[i].title;
                  this.$router.push({ name: "singleLive" });
                } else {
                  if (res.data.data[i].type == "product") {
                    this.name = res.data.data[i].title;
                    this.realtitle = res.data.data[i].title;
                    this.isForSale = res.data.data[i].product_state === 4
                    if(res.data.data[i].validity_term_type){
                      this.all_validity_term_value = res.data.data[i].all_validity_term_value;
                    }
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
    getClassname(id, type, lock, comment) {
      if (id == this.productid && type == this.producttype) {
        if (lock == 1) {
          return " class_select";
        } else {
          if (comment == 0) {
            return " class_isok";
          } else {
            return " class_finish";
          }
        }
      } else {
        if (lock == 1) {
          return "class_select";
        } else {
          if (comment == 0) {
            return "class_isok";
          } else {
            return "class_finish";
          }
        }
      }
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
    setShow(t){
        if(t){
          const now = new Date().getTime()
          const time = new Date(t).getTime()
          return now < time
        }else return false
    },
    setTexts(t) {
      if (t.state === 0) return "已冻结";
      else if (t.type == "product") {
        if(t.validity_term_type&&t.all_validity_term_value){
          if(this.setShow(t.all_validity_term_value)){
            return `${t.all_validity_term_value}后失效`;
          }else return '已过期'
        }
        else if (t.validity_term_state == "0") return "永久有效";
        else {
          return this.setTimeDays(
            t.buy_time,
            t.validity_term_unit,
            +t.validity_term_value
          );
        }
      } else return "永久有效";
    },
    ...mapActions(["renderMenus", "userIsBuy", "changeProductx"])
  },
  watch: {
    changeIDs(curVal, oldVal) {
      this.getData();
      this.getUserinfo();
    }
  },
  computed: {
    ...mapState({
      user_info: state => state.auth.userInfo,
      isbuy: state => state.auth.allBuy,
      productx_id: state => state.change_id.productx_id
    }),
    changeIDs() {
      return this.$store.state.change_id.productx_id;
    }
  },
  mounted() {
    this.getData();
    this.getUserinfo();
    this.getUserCur();
  }
};
</script>
<style>
.confirm-btn{
  font-size: 14px !important;
}
.el-message-box__header{
  padding: 30px 27px 10px 27px !important;
}
</style>
<style scoped lang="less">
.ersonal-header {
  width: 1200px;
  height: 200px;
  background: #ffffff;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  margin: 0 auto;
  margin-top: 20px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  position: relative;
}
.option-title{
  flex: 1;
}
.user-head {
  min-width: 120px;
  max-width: 120px;
  height: 120px;
  margin-right: 25px;
  box-sizing: border-box;
  margin-left: 50px;
}
.user-head img {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
}
// h1 {
//   font-size: 24px;
//   color: #141111;
//   letter-spacing: 0;
//   font-weight: 500;
//   margin: 2px 0 17px;
//   white-space: nowrap;
// }
.btn-container {
  width: 100%;
}
.el-row--flex.is-justify-end {
  justify-content: flex-end;
}
.btn-container .el-button {
  background-color: #3daaff;
  color: #ffffff;
  border-radius: 2px;
  font-size: 16px;
  border: 0;
  width: 140px;
  height: 38px;
}
.title-name {
  font-family: PingFangSC-Medium;
  font-size: 20px !important;
  color: #333333 !important;
  letter-spacing: 0 !important;
  margin-bottom: 20px !important;
  font-weight: bold !important;
}
.title-percen {
  font-family: PingFangSC-Regular;
  font-size: 18px;
  color: #333333;
  letter-spacing: 0.48px;
  line-height: 25px;
  white-space: nowrap;
  margin-bottom: 15px;
}
.title-time {
  font-family: PingFangSC-Regular;
  font-size: 12px;
  color: #8a8a8a;
  letter-spacing: 0.32px;
}
.title-person {
  display: flex;
  align-items: center;
}
.title-now {
  font-family: PingFangSC-Regular;
  font-size: 18px;
  color: #333333;
  letter-spacing: 0;
  margin-bottom: 20px;
}
.title-person-cop {
  background: #239bf9;
  border-radius: 2px;
  border-radius: 2px;
  width: 47px;
  height: 18px;
  margin-right: 15px;
  p {
    font-family: PingFangSC-Medium;
    font-size: 13px;
    color: #ffffff;
    letter-spacing: 0;
    text-align: center;
    line-height: 18px;
  }
}
.title-person-single {
  display: flex;
  align-items: center;
  margin-right: 15px;
  img {
    width: 16px;
    height: 16px;
    margin-right: 4px;
  }
  .title-person-single-type {
    margin-right: 4px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #333333;
    letter-spacing: 0;
  }
  .title-person-single-percen {
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #239bf9;
    letter-spacing: 0;
  }
}
.user-right {
  position: absolute;
  right: 20px;
  top: 20px;
  display: flex;
  align-items: center;
  .user-right-left {
    width: 40px;
    height: 32px;
    background: #239bf9;
    border-radius: 2px 0 0 2px;
    border-radius: 2px 0px 0px 2px;
    p {
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0;
      text-align: center;
      line-height: 32px;
    }
  }
  /deep/ .el-input__inner {
    height: 32px;
    border-radius: 0px 2px 2px 0px;
    line-height: 30px;
  }
  /deep/ .el-input__icon {
    line-height: 32px;
  }
}
.for-sale-view{
  width: 1200px;
  background: #FFFFFF;
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
  margin: 0 auto;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  line-height: 24px;
  padding: 20px 50px;
  color: red;
  font-size: 16px;
  display: flex;
  align-items: flex-start;
}
.course-tips{
  width: 20px;
  margin-right: 5px;
}
.overall{
  width: 1200px;
  height: 80px;
  background: #FFFFFF;
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
  margin: 0 auto;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  .overall-left{
    // width: 36px;
    height: 40px;
    margin-left: 50px;
    margin-right: 20px;
    p{
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #333333;
      letter-spacing: 2px;
      line-height: 20px;
    }
  }
  .overall-middle{
    .overall-middle-top{
      width: 884px;
      height: 16px;
      background: #EEEEEE;
      border-radius: 2px;
      border-radius: 2px;
      margin-bottom: 5px;
      .overall-middle-top-single{
        background: #239BF9;
        border-radius: 2px 0px 0px 2px;
        height: 16px;
      }
    }
    .overall-middle-end{
      display: flex;
      align-items: center;
      p{
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #999999;
        letter-spacing: 0;
      }
      .percent{
        font-family: PingFangSC-Medium;
        font-size: 12px;
        color: #239BF9;
        letter-spacing: 0;
      }
      .overall-middle-end-right{
        margin-left: auto;
      }
    }
  }
  .overall-right{
    margin-left: auto;
    margin-right: 50px;
  }
}
</style>
