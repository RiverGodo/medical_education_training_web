<template>
  <div class="my-score-view">
    <el-row class="tab-bar" type="flex">
      <el-header style="display:flex;padding:0 !important;">
        <p class="my-score-view-title">全部证书</p>
        <p class="my-score-view-sub-title">（完成培训后可领取）</p>
      </el-header>
    </el-row>
    <div class="score-content">
      <div class="houner" v-if='showHouner'>
          <div class="houner-main" v-for="(item, index) in Houner" :key="index" >
            <div class='score-title'>
              <h1>{{item.name}}</h1>
              <p>{{item.detail}}</p>
            </div>
            <div class="houner-img">
              <el-carousel height="360px" style="width:100%" indicator-position="none">
                <el-carousel-item v-for="(item3, index3) in item.img_url" :key="index3">
                  <img class="hounermainpage" :src="item3" :style="rederectUrl(item3)" alt="">
                </el-carousel-item>
              </el-carousel>
            </div>
            <button v-show="item.state == 0" @click="handleShowHouner(item.honour_id)" class="get-certificate">领取证书</button>
            <button class="see-certificate" v-show="item.state == 1" @click="seeHouners(item.honour_id)">查 看</button>
          </div>
      </div>
      <div class="certificate-list" v-else>
        <empty-msg >
          <p>完成项目课程后即可查看你的荣誉证书，请继续学习吧！</p>
        </empty-msg>
      </div>
    </div>
    <el-dialog width="540px"  center  class="houner_nobuy" title="领取证书" :visible.sync="isHouner">
      <p class="houner_nobuy_title">*请填写正确的收件信息，我们将为您邮寄证书！</p>
      <div style="height:50px"></div>
      <div class="houner_nobuy_main">
        <div style="margin-top:30px" class="houner_nobuy_input">
          <p class="title">收 件 人：</p>
          <input v-show="seletype == 0" type="text" v-model="form.name" placeholder="输入收件人姓名">
          <p class="desc" v-show="seletype == 1" >{{form.name}}</p>
        </div>
        <div class="houner_nobuy_input">
          <p class="title">联系电话：</p>
          <input v-show="seletype == 0" type="text" v-model="form.phone" placeholder="输入联系电话">
          <p class="desc" v-show="seletype == 1" >{{form.phone}}</p>
        </div>
        <div v-show="seletype == 0"  style="margin-top:18px"  class="houner_nobuy_input">
          <p style=" display: flex;align-items: center;" class="title">所在地区：</p>
           <el-cascader expand-trigger="hover" placeholder="请选择地址" :options="options" :props="optionProps" v-model="form.city_code" @change="handleChange"></el-cascader>
        </div>
        <div v-show="seletype == 1" class="houner_nobuy_input">
          <p style=" display: flex;align-items: center;" class="title">所在地区：</p>
           <p class="desc"  v-show="seletype == 1">{{site}}</p>
        </div>
        <div class="houner_nobuy_input">
          <p class="title">详细地址：</p>
          <input v-show="seletype == 0" type="text" v-model="form.cite_desc" placeholder="输入详细地址">
          <p class="desc" v-show="seletype == 1" >{{form.cite_desc}}</p>
        </div>
      </div>
      <button v-show="seletype == 0" @click="sureSubmit(1)" class="houner_nobuy_button">提 交</button>
      <div v-show="seletype == 1" class="two_button">
        <button @click="sureSubmit(0)" class="two_button_first">取 消</button>
        <button @click="sureSubmit(2)" class="two_button_second">确 定</button>
      </div>
    </el-dialog>
    <el-dialog width="540px"  center  class="houner_nobuy" title="查看证书" :visible.sync="seeHouner">
      <div class="houner_nobuy_main">
        <div style="margin-top:30px" class="houner_nobuy_input">
          <p class="title">收 件 人：</p>
          <p class="desc" >{{seeHounerdata.consignee}}</p>
        </div>
        <div class="houner_nobuy_input">
          <p class="title">联系电话：</p>
          <p class="desc" >{{seeHounerdata.phone}}</p>
        </div>
        <div class="houner_nobuy_input">
          <p style=" display: flex;align-items: center;" class="title">所在地区：</p>
           <p class="desc" >{{seeHounerdata.address_code}}</p>
        </div>
        <div class="houner_nobuy_input">
          <p class="title">详细地址：</p>
          <p class="desc"  >{{seeHounerdata.address_detail}}</p>
        </div>
      </div>
    </el-dialog>
    <id-dialog v-show="idDialogVisible" @isshowDia="isShowlogs"></id-dialog>
  </div>
</template>
<script>
import { getUserHonours,applyMail} from "../../api/user_property";
import EmptyTemplate from "../../components/EmptyTemplate";
import { mapState } from "vuex";
import { getCity } from "../../api/order";
import IdDialog from "../../components/IdDialog.vue";
export default {
  data() {
    return {
      idDialogVisible:false,
      radarData: {
        labels: ["学术功底", "综合素质", "培训表现", "语言表达", "教学技能"],
        datasets: [
          {
            data: [],
            backgroundColor: "rgba(240,107,29,0.40)",
            borderColor: "rgba(240,107,29,0.50)",
            pointBackgroundColor: "#3DAAFF ",
            pointBorderColor: "transparent",
            radius: 5,
            pointRadius: 5,
            pointHoverRadius: 5
          },
          {
            data: [100, 100, 100, 100, 100],
            backgroundColor: "rgba(240,107,29,0.10)",
            borderWidth: 0,
            pointRadius: 0,
            borderColor: "transparent"
          },
          {
            data: [75, 75, 75, 75, 75],
            backgroundColor: "rgba(240,107,29,0.10)",
            borderWidth: 0,
            pointRadius: 0,
            borderColor: "transparent"
          },
          {
            data: [50, 50, 50, 50, 50],
            backgroundColor: "rgba(240,107,29,0.10)",
            borderWidth: 0,
            pointRadius: 0,
            borderColor: "transparent"
          },
          {
            data: [25, 25, 25, 25, 25],
            backgroundColor: "rgba(240,107,29,0.10)",
            borderWidth: 0,
            pointRadius: 0,
            borderColor: "transparent"
          }
        ]
      },
      showHouner:false,
      Houner:[],
      isHouner :false,
      seeHouner:false,
      seeHounerdata:{},
      form: {
        name: "",
        phone: "",
        city: "请选择地址",
        city_code:[],
        cite_desc: "",
        product_id:0,
        houner_id:0
      },
       optionProps: {
          value: 'id',
          label: 'name',
          children: 'children'
        },
         options: [],
         selectedOptions2: [],
         site:"",
         seletype:0
    };
  },
  watch:{
    changeIDs(curVal, oldVal){
       this.getData();
    }
  },
  components: {
    "empty-msg": EmptyTemplate,
    "id-dialog": IdDialog
  },
  computed: {
    ...mapState({
      user_info: state => state.auth.userInfo,
      productId: state => state.course.productId,
      isbuy: state => state.course.isbuy,
      productx_id:state => state.change_id.productx_id
    }),
    changeIDs(){
      return this.$store.state.change_id.productx_id
    }
  },
  methods: {
    handleShowHouner(id) {
      if (getCookies('integrated') == 'true') {
        this.seletype = 0
        this.isHouner = true
        this.form.product_id = getCookies("PRODUCTID")
        this.form.houner_id = id
        getCity().then(res => {
          this.options = res.data.data
        })
      }else{
        this.idDialogVisible = true
      }
    },
    sureSubmit(types) {
      var city = document.getElementById("city")
      if (types == 2) {
        applyMail(this.form).then(res => {
         if (res.data.res_code == 1) {
            alert("领取成功！");
            this.isHouner = false;
            this.getData();
            this.$forceUpdate();
         }else{
           this.isHouner = false;
         }
        })
      }else{
        this.seletype = types
      }
    },
    getData(){
      if (this.isbuy == true) {
        getUserHonours(this.productId).then(res => {
            if (res.data.res_code == 1 && res.data.data != "") {
                this.Houner = res.data.data
                this.showHouner = true
            }else{
              this.showHouner = false
            }
          })
        }else{
          this.showHouner = false
        }
    },
    handleChange(value) {
        let local = ''
        this.options.forEach(item => {
          if(item.id == value[0]) {
            local = item.name
            item.children.forEach(item1 => {
              if(item1.id == value[1]) {
                local = local + '/' + item1.name
                item1.children.forEach(item2 => {
                  if(item2.id == value[2]) {
                    local = local + '/' + item2.name
                    this.site = local
                  }
                })
              }
            })
          }
        })
      },
      seeHouners(id){
        for (let p = 0; p < this.Houner.length; p++) {
         if (this.Houner[p].honour_id == id) {
           this.seeHounerdata = this.Houner[p]
           this.seeHouner = true
           break;
         }
        }
      },
      rederectUrl(url){
        let bloks = document.createElement("img")
        bloks.src = url 
        let numbs = 539/360
        return bloks.naturalWidth/bloks.naturalHeight > numbs ? "width:539px;height:auto;" : "height:360px;width:auto;"
      },
      isShowlogs(payload) {
      this.idDialogVisible = payload
    }
  },
  mounted() {
    this.getData();
  }
};
</script>
<style lang="less">
.get-certificate{
  width: 140px;
  height: 36px;
  border: 1px solid #3DAAFF;
  border-radius: 2px;
  font-family: PingFangSC-Medium;
  font-size: 16px;
  color: #ffffff;
  letter-spacing: 1px;
  text-align: center;
  cursor:pointer;
  position: absolute;
  background:#3DAAFF;
  top: 30px;
  right: 0; 
}
.see-certificate{
  width: 140px;
  height: 36px;
  border: 1px solid #3DAAFF;
  border-radius: 2px;
  font-family: PingFangSC-Medium;
  font-size: 16px;
  color: #3DAAFF;
  letter-spacing: 1px;
  text-align: center;
  cursor:pointer;
  position: absolute;
  background:#ffffff;
  top: 30px;
  right: 0; 
}
.my-score-view {
  .my-score-view-title{
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #141111;
    letter-spacing: 1px;
    text-align: center;
  }
  .my-score-view-sub-title{
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #8A8A8A;
    letter-spacing: 0.78px;
  }
  .tab-bar {
    height: 65px;
    line-height: 65px;
  }
  .score-content {
    .score-title {
      width: 662px;
      h1 {
        font-weight: 400;
        margin-bottom: 21px;
        font-family: PingFangSC-Regular;
        font-size: 24px;
        color: #333333;
        letter-spacing: 0;
        line-height: 24px;
      }
      p {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #333333;
        letter-spacing: 1px;
        line-height: 24px;
      }
    }
    .houner{
      display: flex;
      justify-content: space-between;
      width: 840px;
      flex-wrap: wrap;
      .houner-main{
        width: 100%;
        border-bottom: 1px solid #e5e5e5;
        padding-bottom: 30px;
        margin-top: 30px;
        position: relative;
        .houner-img{
          width: 662px;
          height: 400px;
          margin-top: 20px;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          .hounermainpage{
            margin: 0 auto;
            max-width: 539px;
            max-height: 360px;
            display: block;
          }
        }
        .houner-title{
          margin: 20px auto;
          font-family: PingFangSC-Regular;
          font-size: 18px;
          color: #141111;
          letter-spacing: 1px;
          text-align: center;
        }
        .houner-desc{
          font-family: PingFangSC-Regular;
          font-size: 12px;
          color: #8A8A8A;
          letter-spacing: 0;
          line-height: 22px;
        }
      }
    }
  }
  .certificate-list {
    padding: 0 0 42px;
    .el-carousel {
      overflow-y: hidden;
      .el-carousel__container {
        .el-carousel__item {
          padding: 0 80px;
          box-sizing: border-box;
          img {
            height: 100%;
            margin: 0 auto;
            display: block;
            box-sizing: border-box;
          }
        }
      }
      .el-carousel__indicators {
        position: relative;
        bottom: -10px;
        text-align: center;
        .el-carousel__indicator {
          .el-carousel__button {
            background-color: #cccccc;
            opacity: 1;
            width: 10px;
            height: 10px;
            border-radius: 50%;
          }
          &.is-active {
            .el-carousel__button {
              background-color: #757575;
            }
          }
        }
      }
    }
  }
}
.houner_nobuy{
  /deep/ .el-cascader {
      width: 100%;
  }
  /deep/ .el-dialog__header{
    padding: 20px 20px 10px;
    border-bottom: 1px solid #eeeeee;
    margin: 0 20px;
    text-align: center;
  }
  /deep/ .el-dialog__body{
    padding: 0 50px 40px 50px;
    text-align: center;
  }
  /deep/ .el-input__inner{
    line-height: 32px;
  }
   /deep/ .el-dialog__headerbtn{
  top: 12px;
  font-size: 32px !important;
}
  .houner_nobuy_title{
    width: 100%;
    height: 45px;
    background: #FCF6E5;
    text-align: center;
    line-height: 45px;
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #EB834F;
    letter-spacing: 0.32px;
    position: absolute;
    top: 55px;
    left: 20px;
    width: 500px;
    right: 20px;
  }
  .houner_nobuy_main{
    .houner_nobuy_input{
      display: flex;
      margin-top: 24px;
      .title{
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #474C63;
        letter-spacing: 1px;
        text-align: left;
        width: 22%;
      }
      input{
        border: none;
        border-bottom: 1px solid #EEEEEE;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #474C63;
        letter-spacing: 1px;
        text-align: left;
        padding-bottom: 10px;
        padding-left: 13px;
        width: 100%;
        outline: none;
      }
       ::-webkit-input-placeholder { /* WebKit browsers */
          color: #999999;
        }
        ::-moz-placeholder { /* Mozilla Firefox 19+ */
          color: #999999;
        }
        :-ms-input-placeholder { /* Internet Explorer 10+ */
          color: #999999;
        }
      .desc{
        padding-bottom: 9.5px;
        width: 100%;
        text-align: left;
        padding-left: 13px;
        overflow: hidden;
        word-wrap: break-word;
      }
    }
  }
  .houner_nobuy_button{
    width: 200px;
    height: 40px;
    background: #239EFF;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Medium;
    font-size: 16px;
    color: #FFFFFF;
    letter-spacing: 2px;
    text-align: center;
    display: block;
    margin: 0 auto;
    margin-top: 48.5px;
    cursor: pointer;
  }
  .two_button{
    margin: 0 auto;
    margin-top: 40px;
    width: 100%;
    display: block;
    text-align: center;
    button{
      width: 132px;
      height: 40px;
      font-family: PingFangSC-Medium;
      font-size: 16px;
      letter-spacing: 0;
      text-align: center;
      border-radius: 4px;
      border-radius: 4px;
      cursor: pointer;
    }
    .two_button_first{
      border: 1px solid #239EFF;
      background: #ffffff;
      color: #239EFF;
      margin-right: 8px;
    }
    .two_button_second{
      background: #239EFF;
      color: #ffffff;
    }
  }
  .houner_window_main {
    width: 335px;
    background: #ffffff;
    margin: 0 auto;
    border-radius: 4px;
    height: 480px;
    position: relative;
    .window_top {
      display: flex;
      align-items: center;
      padding-top: 31px;
      margin-left: 35px;
      img {
        width: 107px;
        height: 77px;
        margin-right: 18px;
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 20px;
        color: #f5a623;
        letter-spacing: 0;
      }
    }
    .city_desc {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #474c63;
      letter-spacing: 0;
      line-height: 24px;
      margin-right: 20px;
      margin-left: 20px;
      margin-top: 22px;
      margin-bottom: 30px;
    }
    .window_input {
      margin-right: 20px;
      margin-left: 20px;
      .input_top {
        display: flex;
        input {
          width: 43%;
          margin: 0;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 1px;
          text-align: left;
          border: none;
          border-bottom: 1px solid #f0f0f7;
          padding-bottom: 11.5px;
          margin-right: 20px;
        }
      }
      .city_change {
        border-bottom: 1px solid #f0f0f7;
        padding-bottom: 11.5px;
        margin-top: 24.5px;
        margin-bottom: 24.5px;
        p {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #999999;
          letter-spacing: 1px;
          text-align: left;
        }
      }
      .city_detial {
        width: 100%;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #999999;
        letter-spacing: 1px;
        text-align: left;
        border: none;
        border-bottom: 1px solid #f0f0f7;
        padding-bottom: 11.5px;
        display: flex;
      }
    }
  }
  .sure_data {
    display: flex;
    align-items: center;
    margin-left: 20px;
    margin-top: 14.5px;
    margin-bottom: 35px;
    p {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #b4b4b4;
      letter-spacing: 1px;
      margin-left: 10px;
    }
    input {
      background: #ffffff;
      color: #333333;
    }
  }
  .houner_win_btn {
    display: flex;
    display: block;
    margin: 0 auto;
    width: 120px;
    height: 36px;
    background: #239eff;
    border-radius: 4px;
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #ffffff;
    letter-spacing: 0;
    text-align: center;
    cursor: pointer;
  }
}
/deep/.el-dialog__headerbtn{
  font-size: 19px !important;
}
/deep/ .el-dialog--center .el-dialog__body{
  padding: 0 !important;
}
/deep/ .el-dialog__body{
  padding: 0 !important;
}
</style>