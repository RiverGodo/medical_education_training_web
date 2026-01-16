<template>
  <el-tabs v-model="selectedTab" class="course">
    <el-tab-pane name="online">
      <span style="color:#239eff;" slot="label" class="tab">培训评价</span>
      <empty-msg v-if="isScoreState == 0">
        <p>不需要评价</p>
      </empty-msg>
      <empty-msg v-else-if="isScoreState == 1&&couldScore == 0">
        <p>{{isScoreState === 1 ? '请完成课程后进行评价' : isScoreState === 0 ? '不需要评价' : '' }}</p>
      </empty-msg>
      <div v-show="couldScore == 1 && isTraining == 0&&isScoreState" >
        <div v-for="(it, i) in evaluateTit" :key="i" class="tab_first question">
            <p>{{i + 1}}. {{it[0]}}：</p>
            <div class="score_input">
                <el-rate @change="setStar($event, i)" v-model="it[1]" />
            </div>
        </div>
        <div class="tab_end">
          <p>其他意见/建议：</p>
          <el-input
            type="textarea"
            v-model="question"
            :autosize="{ minRows: 4, maxRows: 4}"
            placeholder="您的评价有助于我们做出更好的内容～"
          ></el-input>
        </div>
        <button @click="handleSend()" class="tab_but">提交</button>
      </div>
      <div v-show="couldScore == 1 && isTraining == 1" class="allTrain">
          <div class="allTraintop">
              <p class="title">{{this.traintitle}}</p>
              <p class="time">{{this.traintime}}</p>
          </div>
          <div v-if="evaluateView.length>0&&evaluateTit.length>0">
            <div v-for="(itemScore, i) in evaluateView" :key="i" class="tab_first question">
                <p>{{i + 1}}. {{evaluateTit[i][0]}}：</p>
                <div class="score_input">
                    <el-rate :disabled="true" :value="itemScore"></el-rate>
                </div>
            </div>
          </div>
          <div v-show="this.question" class="mytext">
              <p class="title">我的意见/建议：</p>
              <p class="desc">{{this.question}}</p>
          </div>
      </div>
    </el-tab-pane>
  </el-tabs>
</template>
<script>
import myChart from "echarts";
import EmptyTemplate from "../../components/EmptyTemplate";
import * as TaskAPIs from "../../api/my_task";
import { mapState,mapActions } from "vuex";
import * as CurriculumAPIs from "../../api/my_curriculum";
import * as CurrApi from "../../api/curriculum";
export default {
  data() {
    return {
      evaluateView: [],
      evaluateTit: [],
      isScoreState: null,
      selectedTab: "online",
      radio1: "",
      radio2: "",
      radio3: "",
      radio4: "",
      radio5: "",
      question: "",
      traintime:"",
      traintitle:"",
      isTraining:0,
      couldScore:0
    };
  },
  methods: {
    setStar(val, i){
        this.evaluateTit[i][1] = val
        this.evaluateTit[i][2] = val*2
    },
     getScoreState(){
      CurriculumAPIs.myProductDetail().then(r => {
        this.isScoreState = r.data.data.product_base_info[0].evaluate_state
        if(this.isScoreState){
          this.evaluateTit = []
          CurrApi.getEvaluateByProduct(r.data.data.product_id).then(res => {
            res.data.data.product_evaluate.map((t) => {
              this.evaluateTit.push([t.evaluate_content, 0, 0, t.id])
            })
          })
        }
      })
    },
    getScore(){
        let arr = []
        let d = this.evaluateTit
        let fiveStarList = []
        d.map((t,i) => {
            arr.push({ type: i + 1, score: t[2], stars_num: t[1], evaluate_id: t[3] })
            fiveStarList.push(t[1])
        })
        return [ arr, fiveStarList ]
    },
    handleSend() {
      let d = this.getScore()
      if(!d[1].includes(0)){
        TaskAPIs.scoreTask(getCookies("PRODUCTID"),d[0],this.question).then(res => {
        if (res.data.res_code == 1) {
          this.evaluateView = d[1]
          this.$message({ message: '评价成功!', type: 'success' });
          var myDate = new Date()
          this.traintime = myDate.toLocaleDateString()
          this.isTraining = 1
        }
      })
      }else{
        this.$message({ message: '请完成课程评分选项!', type: 'warning' });
      }
    },
    getData(){
      this.evaluateView = []
      TaskAPIs.getProdcutScore(getCookies("PRODUCTID")).then(res => {
        if (res.data.res_code == 1) {
          this.couldScore = res.data.data.could_score    
          this.isTraining = res.data.data.is_comment
          this.question = res.data.data.comment
          if(res.data.data.scores.length>0){
            res.data.data.scores.forEach((t,i) => {
                this.evaluateView.push(t.stars_num)
            })
          }
          this.traintime = res.data.data.comment_time
          this.traintitle = res.data.data.product_title
        }
      })
    }
  },
  mounted() {
    this.getData();
    this.getScoreState()
  },
  watch:{
    changeIDs(curVal, oldVal){
      this.getData();
      this.getScoreState()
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
  components: { "empty-msg": EmptyTemplate }
};
</script>
<style lang="less">
.tab {
  padding-bottom: 20px;
  font-size: 18px;
  line-height: 25px;
  letter-spacing: 1px;
  color: #141111;
  padding-left: 24px;
  padding-right: 24px;
}
.el-tabs__active-bar {
  background-color: #3daaff;
}
.question {
  margin-bottom: 30px;
  p {
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    line-height: 16px;
    margin-bottom: 20px;
  }
  span {
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    line-height: 16px;
  }
}
.tab_first {
  p {
    margin-top: 15px;
  }
}
.tab_select {
  margin-left: 20px;
}
.tab_end {
  p {
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    line-height: 16px;
    margin-bottom: 20px;
  }
  input {
    width: 600px;
    height: 100px;
    background: #ffffff;
    border: 1px solid #dddddd;
    box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    border-radius: 4px;
  }
}
.tab_but {
  width: 148.8px;
  height: 36px;
  font-family: PingFangSC-Medium;
  font-size: 16px;
  color: #ffffff;
  letter-spacing: 0;
  text-align: center;
  background: #239bf9;
  border-radius: 2px;
  border-radius: 2px;
  margin-left: 225.7px;
  margin-top: 20px;
  margin-bottom: 38px;
  cursor: pointer;
}
.el-textarea {
  width: 600px;
  height: 102px;
}
.allTrain{
  .allTraintop{
    .title{
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      line-height: 18px;
      margin-bottom: 15px;
      padding-left: 5px;
      border-left: 3px solid #239EFF;
      margin-top: 15px;
    }
    .time{
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #B4B4B4;
      letter-spacing: 0;
      line-height: 14px;
    }
  }
  .mytext{
    .title{
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #333333;
      letter-spacing: 0;
      line-height: 16px;
      margin-top: 68.3px;
      border-left: 3px solid #239eff;
      padding-left: 5px;
    }
    .desc{
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #333333;
      letter-spacing: 0;
      line-height: 28px;
      margin-top: 10px;
      margin-bottom: 75px;
      margin-left: 5px;
    }  
  }
}
</style>
