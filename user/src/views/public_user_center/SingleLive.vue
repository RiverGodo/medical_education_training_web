<template>
  <div style="background: #f9f9f9;min-height: 100vh;" class="singleLive">
    <combine-header></combine-header>
    <user-progress></user-progress>
    <empty-msg v-if="livestate == false">
        <p> 暂无直播课 </p>
    </empty-msg>
    <div v-else class="live_main">
      <div v-for="(item2, index2) in livesdata" :key="index2" @click="goVhall(item2.class_id,item2.live_catalog_id,item2.state)" class="live_class">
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
            <p class="data"><span v-show="item2.start_time != null">上课时间：{{item2.start_time}} &nbsp;&nbsp;&nbsp;</span>直播时长：{{item2.duration}}分钟</p>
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
  </div>
</template>
<script>
import EmptyTemplate from "../../components/EmptyTemplate";
import CombineHeader from "../../components/MyClassHeader.vue";
import * as LiveAPIs from "../../api/my_live";
import UserProgress from "../../components/UserProgress.vue";
import { mapState } from "vuex";
export default {
  data() {
    return {
      product_name: [],
      isbuys: "",
      pro_id: "",
      cur_id: "",
      items:[1,2,3],
      livesdata:"",
      livestate:false
    };
  },
  methods: {
    getLives(){
      LiveAPIs.getMySingleLive().then(res => {
        if (res.data.res_code == 1) {
          this.livesdata = res.data.data.catalogs
          this.livestate = true
        }else{
          this.livestate = false
        }
      })
    },
    goVhall(id,liveid,state){
      LiveAPIs.getStudentAddress(id).then(res => {
        if (res.data.res_code == 1) {
          window.open(res.data.data.url)
        }else{
          alert(res.data.msg)
        }
      })
      LiveAPIs.liveChangeState(liveid,state)
    }
  },
  watch:{
    changeIDs(curVal, oldVal){
      this.getLives();
    }
  },
  mounted() {
    this.getLives();
  },
  computed: {
    changeIDs(){
      return this.$store.state.change_id.productx_id
    }
  },
  components: {
    "combine-header": CombineHeader,
    "empty-msg": EmptyTemplate,
    "user-progress": UserProgress
  }
};
</script>
<style scoped lang="less">
a {
  color: #333333;
  text-decoration: none;
}
.personal-center-container {
  padding-bottom: 30px;
}
.banner {
  margin-top: 100px;
  text-align: center;
}
.ersonal-center {
  margin: 20px auto;
  width: 1200px;
}
.child-container {
  border-left: 1px solid #e5e5e5;
  padding-left: 49px;
  padding-right: 20px;
  float: left;
  width: 830px;
  margin-left: 300px;
  margin-top: 100px;
}
.live-header {
  width: 100%;
  .live-header-main {
    height: 100%;
    width: 1200px;
    margin: 0 auto;
    display: flex;
  }
}
.proname {
  margin-left: 10px;
  line-height: 100px;
  cursor: pointer;
  color: #3daaff;
}
.user-project {
  height: 157px;
  margin-bottom: 26px;
  padding-top: 26px;
  box-sizing: border-box;
  background: url("../../assets/studyback.jpg");
}
.view-md {
  max-width: 1200px;
  min-width: 800px;
  margin: 0 auto;
}
.el-row--flex.is-align-middle {
  align-items: center;
}
.el-row--flex {
  display: flex;
}
.el-row {
  position: relative;
  box-sizing: border-box;
}
.user-project .user-head {
  min-width: 105px;
  max-width: 105px;
  height: 105px;
  margin-right: 30px;
  box-sizing: border-box;
}
.user-project .user-head img {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
}
.user-project h1 {
  font-size: 24px;
  color: #141111;
  letter-spacing: 0;
  font-weight: 500;
  margin: 2px 0 17px;
  white-space: nowrap;
}
.user-project .btn-container {
  width: 100%;
}
.el-row--flex.is-justify-end {
  justify-content: flex-end;
}
.user-project .btn-container .el-button {
  background-color: #3daaff;
  color: #ffffff;
  border-radius: 2px;
  font-size: 16px;
  border: 0;
  width: 157px;
  height: 39px;
}
.el-button {
  white-space: nowrap;
  cursor: pointer;
  background: #fff;
  text-align: center;
  box-sizing: border-box;
  margin: 0;
  padding: 10px 15px;
}
.title-name {
  font-family: PingFangSC-Regular;
  font-size: 18px !important;
  color: #333333 !important;
  letter-spacing: 0.48px !important;
  margin-bottom: 14px !important;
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
.live_main{
    width: 1200px;
    margin: 0 auto;
    padding-bottom: 32px;
    min-height: 60vh;
}
.live_class:hover{
  background: rgba(61,170,255,0.10);
}
.live_class:hover .bluetitles{
  color: #239EFF;
}
.live_class{
  background: #ffffff;
  border: 1px solid #f0f0f7;
  border-radius: 5px;
  border-radius: 5px;
  display: flex;
  padding-top: 21px;
  height: 168px;
  margin-top: 10px;
  margin-bottom: 10px;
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
    width: 500px;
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
    margin-left: auto;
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
    margin-left: auto;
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
      bottom: 30px;
    }
  }
  .live_class_right{
    margin-right: 49px;
    margin-left: auto;
    margin-top: 10px;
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
