<template>
  <div class="download-view">
    <el-row class="tab-body" v-show="($route.query.belong == 'online') || !$route.query.belong">
      <loadingIndicator v-show="doc_list1_state === 'loading' && this.isbuy == true"></loadingIndicator>
      <empty-msg
        v-if="(doc_list1.length == 0 && doc_list1_state == 'loaded') || (user_info && user_info.state == 3) || this.isbuy == false || doc_list1.length == 0">
        <p>该项目课程暂无可下载的资料</p>
      </empty-msg>
      <el-row type="flex" justify="center" class="tab-item" :key="idx" v-for="(item, idx) in doc_list1" v-else>
        <img class="point" :id="'point'+item.student_data_id" v-if="item.data_state == 1" src="../../assets/point.png" alt="">
        <el-col :span="21">
          <div class="depa_main">
            <img class="depa_titleimg" src="../../../static/img/textico.png" alt="">
            <p style="color: #C7C7C7;" v-if="item.data_state == 0">{{item.department_title}}</p>
            <p v-else>{{item.department_title}}</p>
          </div>
          <el-row v-if="item.data_state == 0" class="course-list">
            <el-col :span="2" class="title">
              <p style="color: #C7C7C7;" class="course_item">课件：</p>
            </el-col>
            <el-col :span="12">
              <p style="color: #C7C7C7;" class="course_item">{{item.title}}</p>
            </el-col>
          </el-row>
          <el-row v-else class="course-list">
            <el-col :span="2" class="title">
              <p class="course_item">课件：</p>
            </el-col>
            <el-col :span="12">
              <p class="course_item">{{item.title}}</p>
            </el-col>
          </el-row>
        </el-col>
        <el-col style="display:flex" :span="3" v-if="item.data_state == 0">
          <img class="depa_downimg" style="opacity: 0.6;" src="../../../static/img/nodown.png" alt="">
          <a class="nodownload"> 未解锁 </a>
        </el-col>
        <el-col style="display:flex" :span="3" v-else>
          <img class="depa_downimg" src="../../../static/img/downic.png" alt="">
          <a @click="downloadFile(item.student_data_id,item.attachment_url,item.attachment_name)" class="download" download> 下载 </a>
        </el-col>
      </el-row>
    </el-row>
    <el-row class="tab-body" v-show="$route.query.belong == 'underline'">
      <loadingIndicator v-show="doc_list2_state === 'loading'&& this.isbuy == true"></loadingIndicator>
      <empty-msg
        v-if="(doc_list2.length == 0 && doc_list2_state == 'loaded') || (user_info && user_info.state == 3) || this.isbuy == false" >
        <p>该项目课程暂无可下载的资料</p>
      </empty-msg>
      <el-row type="flex" justify="center" class="tab-item" :key="idx" v-for="(item, idx) in doc_list2" v-else>
        <img class="point" :id="'point'+item.student_data_id" v-if="item.data_state == 1" src="../../assets/point.png" alt="">
        <el-col :span="21">
          <div class="depa_main">
            <img class="depa_titleimg" src="../../../static/img/textico.png" alt="">
            <p style="color: #C7C7C7;" v-if="item.data_state == 0"> {{item.department_title}} </p>
            <p v-else> {{item.department_title}} </p>
          </div>
          <el-row v-if="item.data_state == 0" class="course-list">
            <el-col :span="2" class="title">
              <p style="color: #C7C7C7;" class="course_item">课程：</p>
            </el-col>
            <el-col :span="12">
              <p style="color: #C7C7C7;" class="course_item">{{item.title}}</p>
            </el-col>
          </el-row>
          <el-row v-else class="course-list">
            <el-col :span="2" class="title">
              <p class="course_item">课程：</p>
            </el-col>
            <el-col :span="12">
              <p class="course_item">{{item.title}}</p>
            </el-col>
          </el-row>
        </el-col>
        <el-col style="display:flex" :span="3" v-if="item.data_state == 0">
          <img class="depa_downimg" style="opacity: 0.6;" src="../../../static/img/nodown.png" alt="">
          <a class="nodownload"> 未解锁 </a>
        </el-col>
        <el-col style="display:flex" :span="3" v-else>
          <img class="depa_downimg" src="../../../static/img/downic.png" alt="">
          <a @click="downloadFile(item.student_data_id,item.attachment_url, item.attachment_name)" class="download" download> 下载 </a>
        </el-col>
      </el-row>
    </el-row>
    <el-row class="pager" type="flex" justify="end" v-if="this.isbuy == true">
      <el-pagination v-if="count > 0" @current-change="handleCurrentChange"
        :current-page="currentPage1" :page-size="page.page_size" layout="prev, pager, next" :total="count" ></el-pagination>
    </el-row>
    <div class="showids" v-show="idDialogVisible">
      <div class="showids_main">
        <div class="showids_main_title">
          <p>实名认证</p>
          <img @click="idDialogVisible = false" src="../../assets/close.png" alt="">
        </div>
        <div class="showids_main_bottom">
          <p>请先进行实名认证，认证后即可看课！</p>
          <div class="showids_main_button">
            <button class="hidedialog" @click="idDialogVisible = false">取消</button>
            <button class="goinfo" @click="goinfo()">立即认证</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import dateFormat from "../../helper/dateFormat";
  import EmptyTemplate from "../../components/EmptyTemplate";
  import LoadingIndicator from "../../components/LoadingIndicator";
  import {mapState, mapActions} from "vuex";
  import api from "../../api/config";
  export default {
    data() {
      return {
        items: [],
        page: {
          page_index: 0,
          page_size: 20
        },
        activeName: "1",
        currentPage1: 1,
        subject_list: [],
        idDialogVisible: false
      };
    },
    created() {
      if(!this.$route.query.belong) {
        this.$router.push({name: 'course', query: {belong: 'online'}})
      }
      if (this.isbuy == true) {
        this.get_document_list({
          project_id: this.projectId,
          page_index: this.page.page_index,
          page_size: this.page.page_size,
          type: this.$route.query.belong
        });
      }
    },
    components: {
      "empty-msg": EmptyTemplate,
      loadingIndicator: LoadingIndicator
    },
    filters: {
      formatTime(v) {
        return dateFormat(v, "YYYY-MM-DD");
      }
    },
    watch: {
      changeIDs(curVal, oldVal) {
        this.get_document_list({
          project_id: this.projectId,
          page_index: this.page.page_index,
          page_size: this.page.page_size,
          type: this.$route.query.belong
        });
      },
      doc_list2(val) {
        this.$forceUpdate()
      }
    },
    computed: {
      ...mapState({
        projectId: state => state.course.currentProjectID,
        doc_list1: state => state.download.documentList1,
        doc_list2: state => state.download.documentList2,
        doc_list1_state: state => state.download.documentList1_state,
        doc_list2_state: state => state.download.documentList2_state,
        user_info: state => state.auth.userInfo,
        count: state => state.download.count,
        isbuy: state => state.course.isbuy,
        auth: state => state.auth.userInfo,
        productx_id: state => state.change_id.productx_id
      }),
      changeIDs() {
        return this.$store.state.change_id.productx_id
      }
    },
    methods: {
      ...mapActions(["get_document_list"]),
      /**
       * 根据资料ID查找资料所属学科
       *
       * @function subjectFilter
       * @param  {number} v {item.subject_id}
       */
      subjectFilter(v) {
        return (
          this.subject_list.find(item => item.id == v) &&
          this.subject_list.find(item => item.id == v).name
        );
      },
      /**
       * 实现分页
       *
       * @function handleCurrentChange
       * @param  {number} val
       */
      handleCurrentChange(val) {
        this.page.page_index = val - 1;
        if (this.isbuy == true) {
          this.get_document_list({
            project_id: this.projectId,
            page_index: this.page.page_index,
            page_size: this.page.page_size,
            type: this.$route.query.belong
          });
        }
      },
      downloadFile(id, url, name) {
        if (getCookies('integrated') == 'true') {
          this.$config.sendLogTypes(1)
          api.post('/product/data/check_data', {
            id: id,
            token: getCookies("met_web_token")
          }).then(res => {
            if (document.getElementById("point" + id)) {
              document.getElementById("point" + id).style.display = "none"
            }
          })
          this.$config.downloadFlie(url, name)
        } else {
          this.idDialogVisible = true
        }
      },
      goinfo() {
        this.$router.push({ name: "personal-info" })
      }
    }
  };
</script>
<style lang="less">
  .download-view {
    .tab-header {
      width: 100%;
      line-height: 63px;
      border-bottom: 1px solid #cccccc;
      div {
        margin-left: 50px;
        font-size: 18px;
        color: #141111;
        letter-spacing: 1px;
        cursor: pointer;
        position: relative;
      }
      .is-active {
        &::before {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: #3DAAFF;
        }
      }
    }
    .tab-body {
      .dscj-webfont-document {
        margin-right: 12px;
      }
      .tab-item {
        line-height: 30px;
        display: flex;
        align-items: center;
        padding-top: 15px;
        padding-bottom: 15px;
        border-bottom: 1px solid #e5e5e5;
        padding-left: 20px;
        .course-list {
          margin-top: 8px;
          .el-col-12 {
            margin-left: -15px !important;
          }
        }
        .course_item {
          font-size: 14px;
          color: #757575;
          letter-spacing: 1px;
          line-height: 1.5em;
        }
        .coure_item1 {
          margin-top: 0.5rem;
        }
        p {
          font-size: 18px;
          color: #141111;
          letter-spacing: 1px;
        }
        .download {
          font-size: 16px;
          color: #239BF9;
          letter-spacing: 0.89px;
          text-decoration: none;
          cursor: pointer;
          span {
            margin-right: 10px;
            font-size: 24px;
            vertical-align: middle;
          }
        }
        .nodownload {
          font-family: PingFangSC-Medium;
          font-size: 14px;
          color: #B4B4B4;
          letter-spacing: 1px;
        }
      }
    }
    .pager {
      margin-bottom: 2rem;
    }
    .depa_main {
      display: flex;
      .depa_titleimg {
        width: 26px;
        height: 26px;
        margin-right: 6px;
      }
    }
    .depa_downimg {
      width: 20px;
      height: 20px;
      margin-top: 5px;
      margin-right: 10px;
    }
  }
  .point {
    width: 10px;
    height: 10px;
    position: absolute;
    left: 0;
    top: 0;
  }
  .showids {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(51, 51, 51, 0.50);
    z-index: 99;
    .showids_main {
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
      .showids_main_title {
        background: url(../../assets/idback.png) no-repeat;
        height: 200px;
        display: flex;
        p {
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
        img {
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
      .showids_main_bottom {
        p {
          text-align: center;
          margin-top: 70px;
          margin-bottom: 70px;
          font-size: 20px;
        }
        .showids_main_button {
          text-align: center;
          button {
            width: 180px;
            height: 38px;
            border-radius: 5px;
            border: 1px solid #3daaff;
            font-size: 16px;
            cursor: pointer;
          }
          .hidedialog {
            background: #ffffff;
            color: #3daaff;
            margin-right: 5px;
          }
          .goinfo {
            background: #3daaff;
            color: #ffffff;
            margin-left: 5px;
          }
        }
      }
    }
  }
</style>
