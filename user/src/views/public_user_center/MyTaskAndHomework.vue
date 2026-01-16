<template>
  <el-tabs class="course" v-model="selectedTab" @tab-click="onTabChanged">
    <el-tab-pane name="offline-course">
      <span :class="tabspan == 0 ? 'spanactive':''" slot="label" class="tab">
        <el-badge :is-dot='offlineCourses.recount != 0' > 课程 </el-badge>
      </span>
      <div>
        <loadingIndicator v-show="offlineCoursesState === 'loading'"></loadingIndicator>
        <empty-msg
          v-if="(user_info && user_info.state == 3) || (offlineCourses.list && offlineCourses.list.length === 0) && offlineCoursesState === 'loaded' || offlineCoursesState == 'error' || offlineCourses.list == undefined" >
          <p>该课程暂未分配线下课</p>
        </empty-msg>
        <div class="offline-main" v-else>
          <div class="offline-course" v-for="(item,index) in offlineCourses.list" :key="index" @click="handleExpand(item)">
            <el-row class="offline-course-main-container">
              <el-row class="offline-course-main">
                <el-col :span="21" class="offline-course-main-left">
                  <h3 class="offline-course-title">{{item.title}}</h3>
                  <p class="offline-course-description">{{item.description}}</p>
                  {{item.curriculum_template.title}}
                  <div class="table-main">
                    <table style="width:750px" border="1">
                      <tr class="tb-title">
                        <th>课程名称</th>
                        <th>类型</th>
                        <th>讲师</th>
                        <th>上课地点</th>
                      </tr>
                      <tr v-for="(item6, index) in item.curriculum_template" :key="'mosu'+index">
                        <th>{{item6.title}}</th>
                        <th v-if="item6.type == 2">实践</th>
                        <th v-else-if="item6.type == 3">考试</th>
                        <th v-else>讲座</th>
                        <th>{{item6.teacher_name}}</th>
                        <th>{{item6.class_address}}</th>
                      </tr>
                    </table>
                  </div>
                </el-col>
                <el-col v-if="item.terms && item.terms.length != 0" :span="2" class="offline-course-main-right">
                  <button class="offline-course-main-right-button" type="primary" @click="handleUnflolded(item.id)" v-if="lookstate == item.id">收起</button>
                  <button class="offline-course-main-right-button" type="primary" @click="handleUnflolded(item.id)" v-else>
                    查看 <img v-if="item.term_uncheck_num || item.subject_simple_uncheck_num != 0" class="point-underline" src="../../assets/point.png" alt>
                  </button>
                </el-col>
              </el-row>
              <el-row class="offline-course-sub-expand" v-show="lookstate == item.id" v-if="item.terms && item.terms.length > 0">
                <el-row class="offline-course-sub-expand-main" v-for="(item2, index) in item.terms" :key="index">
                  <p class="offline-course-sub-title">{{item2.title}}</p>
                  <p class="offline-course-sub-des">{{item2.term_underline_description}}</p>
                  <div class="top-button" style="display:flex">
                    <p class="offline-course-sub-time">
                      <span class="offline-course-sub-start">开课日期: {{item2.start_time | formatTime}} 至 {{item2.end_time | formatTime}}</span>&nbsp;
                      <span class="offline-course-sub-end">预约截止日期:{{item2.register_end_time | formatTime}}</span>&nbsp;
                      <span style="margin-left: 30px;">
                         限报名:{{item2.sign_limit}}人
                      </span>
                    </p>
                  </div>
                  <div class="table-main">
                    <table border="1">
                      <tr class="tb-title">
                        <th>课程名称</th>
                        <th>上课时间</th>
                        <th>上课地点</th>
                        <th v-if="item2.enroll_state == 1">状态</th>
                        <th v-if="item2.enroll_state == 1">评分</th>
                      </tr>
                      <tr v-for="(item3, index) in item2.curriculums" :key="index">
                        <th><p class="curriculums-title">{{item3.title}}</p></th>
                        <th>{{item3.class_start_time}}</th>
                        <th>{{item3.class_address}}</th>
                        <th style="color: #2EBF07;" v-show="item2.enroll_state == 1" v-if="item3.sign_state == 1 ">已签到</th>
                        <th style="color: #777777;" v-show="item2.enroll_state == 1" v-if="item3.sign_state == 0 ">未签到</th>
                        <th style="color: #F54802;" v-show="item2.enroll_state == 1" v-if="item3.score != null">{{item3.score}}分</th>
                        <th style="color: #777777;" v-show="item2.enroll_state == 1" v-if="item3.score == null">-</th>
                      </tr>
                    </table>
                  </div>
                  <div class="offline-tutor">
                    <img class="offline-tutor-img" :src="item2.tutor_head_img_url" alt>
                    <div>
                      <p class="offline-tutor-name">{{item2.tutor_realname}}</p>
                      <p class="offline-tutor-title">课程导师</p>
                    </div>
                    <el-row v-if="item2.enroll_state == 1" style="float:right" class="offline-course-footer">
                      <button class="make-appointment disabled" disabled="disabled">已预约</button>
                    </el-row>
                    <el-row v-if="item2.enroll_state == -1" style="float:right" class="offline-course-footer">
                      <button class="make-join disabled" disabled="disabled">不参加</button>
                    </el-row>
                    <el-row v-if="item2.enroll_state == -2" style="float:right" class="offline-course-footer">
                      <button class="make-join disabled" disabled="disabled">报名已结束</button>
                    </el-row>
                    <el-row v-if="item2.enroll_state == 0" style="float:right" class="offline-course-footer">
                      <button class="next-appointment" @click="nexttime(item2.term_id)">下次再约</button>
                      <button class="make-class" @click="gotoschool(item2.title,item2.term_id)">预约上课</button>
                    </el-row>
                  </div>
                </el-row>
              </el-row>
            </el-row>
          </div>
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane v-if="curriculum_offlines.length>0" name="offline_work">
      <span :class="tabspan == 1 ? 'spanactive':''" slot="label" class="tab">
        <el-badge :is-dot='curriculum_offlines_state != 0' > 作业 </el-badge>
        </span>
      <empty-msg v-if="this.curriculum_offlines.length == 0">
        <p>此产品暂无线下作业</p>
      </empty-msg>
      <el-row class="list-top"  v-else v-for="(item, index) in curriculum_offlines" :key="index">
        <img class="point" :id="'point'+item.student_homework_id" v-if="item.homework_state == 1"  src="../../assets/point.png" alt="">
        <el-row v-if="item.homework_state == 0" class="list-top-title">
          <el-col style="color: #C0C0C0;" class="list-top-desc" :span="21">《{{item.curriculum_title}}》</el-col>
          <img class="nodownimg" src="../../assets/nodown.png" alt="">
          <el-col style="color: #C0C0C0;" class="top-title-desc" :span="20">&nbsp;{{item.homework_title}}</el-col>
          <el-col style="color: #C0C0C0;" class="top-title-msdesc" v-show="Dataindex != item.student_homework_id" :span="20">&nbsp;&nbsp;{{item.desc}}</el-col>
        </el-row>
        <el-row v-else class="list-top-title">
          <el-col  class="list-top-desc" :span="21">
            <div v-if="item.homework_state == 4" class="list-top-desc-main">
              <img src="../../assets/class2.png" alt="">
              <p>未通过</p>
            </div>
            <div style="background:#2EBF07;" v-if="item.homework_state == 5" class="list-top-desc-main">
              <img src="../../assets/class1.png" alt="">
              <p>已通过</p>
            </div>
            <div style="background:#ffffff;border: 1px solid #2EBF07;" v-if="item.homework_state == 3" class="list-top-desc-main">
              <img src="../../assets/class3.png" alt="">
              <p style="color:#2EBF07">已提交</p>
            </div>
            <p>《{{item.curriculum_title}}》</p>
          </el-col>
          <span style="margin-top: 50px;" v-if="Dataindex != item.student_homework_id" class="expand-icon" @click="handleShowData(item.student_homework_id)"></span>
          <span style="margin-top: 50px;" v-else class="expand-icon-blu" @click="handleShowData(item.student_homework_id)"></span>
          <p class="title-top-number" v-if="item.score !== 0" v-show="item.homework_state == 5">{{item.score}}<span>分</span></p>
          <el-col class="top-title-desc" :span="20">&nbsp;{{item.homework_title}}</el-col>
          <el-col class="top-title-msdesc" v-show="Dataindex != item.student_homework_id" :span="20">&nbsp;&nbsp;{{item.desc}}</el-col>
        </el-row>
        <el-row class="my-mian-desc" :id="item.student_homework_id" v-if="item.homework_state == 1 || item.homework_state == 2" v-show="Dataindex == item.student_homework_id">
          <p class="work-description" v-html="item.homework_desc"></p>
          <el-row v-show="item.homework_attachment_url" :key="'e'+index" v-for="(item2,index) in jsonParse(item.homework_attachment_url) ">
            <el-row class="myUploadPanelRow" type="flex">
              <p class="myUp-top-fj">附件</p>
              <div class="myUp-top" @click="downloadtext(item2.url, item2.name)">
                <div class="myUp-top-title">
                  <img class="myUp-top-text" src="../../assets/textcopy.png">
                  <p class="myUp-top-name">{{item2.name}}</p>
                  <img class="myUp-top-down" src="../../assets/download.png">
                </div>
              </div>
            </el-row>
          </el-row>
          <el-input type="textarea"  v-model="submitText" :autosize="{ minRows: 5, maxRows: 5}" placeholder="请输入内容..."></el-input>
          <el-row class="my-upload" v-show="fireUrl && fireUrl != ''">
            <el-row :key="'q'+index" v-for="(item2,index) in jsonParse(item.student_attachment_url)">
              <el-row class="myUploadPanelRow" type="flex">
                <p class="myUp-top-fj">附件</p>
                <div class="myUp-top" @click="downloadtext(item2.attachment_url, item2.attachment_name)">
                  <div class="myUp-top-title">
                    <img class="myUp-top-text" src="../../assets/textcopy.png">
                    <p class="myUp-top-name">{{item2.attachment_name}}</p>
                    <img class="myUp-top-down" src="../../assets/download.png">
                  </div>
                </div>
              </el-row>
            </el-row>
            <el-row v-show="fireUrl" :key="'d'+index" v-for="(item2,index) in fireUrl">
              <el-row class="myUploadPanelRow" type="flex">
                <p class="myUp-top-fj">附件</p>
                <div class="myUp-top" @click="downloadtext(item2.attachment_url, item2.attachment_name)">
                  <div class="myUp-top-title">
                    <img class="myUp-top-text" src="../../assets/textcopy.png">
                    <p class="myUp-top-name">{{item2.attachment_name}}</p>
                    <img class="myUp-top-down" src="../../assets/download.png">
                  </div>
                </div>
              </el-row>
            </el-row>
          </el-row>
          <el-button class="myUp-btn" @click="handleSubmit(item.student_homework_id)" >提交</el-button>
          <div style="display:flex" >
            <upload  :maxFileCount="2" :maxFileSize="'300'" :homeworkId="item.task_id" :uploadConfig="uploadConfig" :btnname="0" v-on:uploadComplete="uploadComplete" />
            <upload  :maxFileCount="2" :maxFileSize="'300'" :homeworkId="item.task_id" :uploadConfig="uploadConfig" :btnname="1" v-on:uploadComplete="uploadComplete" />
          </div>
          <span style="font-size: 14px;color: #ff2f1f;">*请将作业附件命名为：姓名+课程名称+作业名称</span>
          <el-row v-show="item.student_homework_answer" v-for="(item11, index) in item.student_homework_answer" :key="'sd'+index">
            <div class="myanswer" v-if="auth">
              <img class="headers-img" :src="auth.head_img_url" alt="">
              <div class="myanswer-main">
                <div style="display:flex">
                  <p class="myanswer-main-name">{{auth.realname}}:</p>
                  <p class="myanswer-main-time">{{item11.update_time}}</p>
                </div>
                <p class="my-ans" >{{item11.answer}}</p>
              </div>
            </div>
            <img v-if="item11.mark_state == 0"  style="position: absolute;right: 0;top:0" src="../../assets/nopass.png" alt="">
          </el-row>
        </el-row>
        <el-row class="my-mian-desc" :id="item.student_homework_id" v-else v-show="Dataindex == item.student_homework_id" >
          <p class="work-description" v-html="item.homework_desc"></p>
          <el-row v-show="item.homework_attachment_url" :key="'s'+index" v-for="(item2,index) in jsonParse(item.homework_attachment_url) ">
            <el-row class="myUploadPanelRow" type="flex">
              <p class="myUp-top-fj">附件</p>
              <div class="myUp-top" @click="downloadtext(item2.url, item2.name)">
                <div class="myUp-top-title">
                  <img class="myUp-top-text" src="../../assets/textcopy.png">
                  <p class="myUp-top-name">{{item2.name}}</p>
                  <img class="myUp-top-down" src="../../assets/download.png">
                </div>
              </div>
            </el-row>
          </el-row>
          <el-row  v-show="item.student_homework_answer" v-for="(item12, index) in item.student_homework_answer" :key="'sp'+index">
            <div class="myanswer" v-if="auth">
              <img class="headers-img" :src="auth.head_img_url" alt="">
              <div class="myanswer-main">
                <div class="myanswer-main-desc">
                  <p class="myanswer-main-name">{{auth.realname}}:</p>
                  <p class="myanswer-main-time">{{item12.update_time}}</p>
                </div>
                <p class="my-ans" >{{item12.answer}}</p>
                <el-row :key="'m'+index" v-for="(item2,index) in jsonParse(item12.attachment_url)">
                  <el-row class="myUploadPanelRow" type="flex">
                    <p class="myUp-top-fj">附件</p>
                    <div class="myUp-top" @click="downloadtext(item2.attachment_url, item2.attachment_name)">
                      <div class="myUp-top-title">
                        <img class="myUp-top-text" src="../../assets/textcopy.png">
                        <p class="myUp-top-name">{{item2.attachment_name}}</p>
                        <img class="myUp-top-down" src="../../assets/download.png">
                      </div>
                    </div>
                  </el-row>
                </el-row>
                <button @click="callback = true,student_homework_answer_id = item12.id" v-if="item12.marks.length == 0">撤回</button>
              </div>
            </div>
            <img v-if="item12.mark_state == 0" style="position: absolute;right: 0;top:0" src="../../assets/nopass.png" alt="">
            <el-row v-for="(item3, index3) in item12.marks" :key="'l'+index3">
              <div class="teacher-main">
                <img :src="item3.head_img_url" alt="">
                <div class="teacher-main-desc">
                  <div class="teacher-main-top">
                    <p class="teacher-name">{{item3.realname}}</p>
                    <p class="teacher-time">{{item3.update_time}}</p>
                  </div>
                  <div class="teacher-main-end">
                    <p class="teacher-talks">{{item3.comment}}</p>
                  </div>
                </div>
              </div>
            </el-row>
          </el-row>
          <div v-if="item.homework_state == 4" >
            <el-row v-show="item.homework_attachment_url" :key="'e'+index" v-for="(item2,index) in jsonParse(item.homework_attachment_url) ">
            <el-row class="myUploadPanelRow" type="flex">
              <p class="myUp-top-fj">附件</p>
              <div class="myUp-top" @click="downloadtext(item2.url, item2.name)">
                <div class="myUp-top-title">
                  <img class="myUp-top-text" src="../../assets/textcopy.png">
                  <p class="myUp-top-name">{{item2.name}}</p>
                  <img class="myUp-top-down" src="../../assets/download.png">
                </div>
              </div>
            </el-row>
          </el-row>
          <el-input type="textarea"  v-model="submitText" :autosize="{ minRows: 5, maxRows: 5}" placeholder="请输入内容..."></el-input>
          <el-row class="my-upload" v-show="fireUrl && fireUrl != ''">
            <el-row :key="'q'+index" v-for="(item2,index) in jsonParse(item.student_attachment_url)">
              <el-row class="myUploadPanelRow" type="flex">
                <p class="myUp-top-fj">附件</p>
                <div class="myUp-top" @click="downloadtext(item2.attachment_url, item2.attachment_name)">
                  <div class="myUp-top-title">
                    <img class="myUp-top-text" src="../../assets/textcopy.png">
                    <p class="myUp-top-name">{{item2.attachment_name}}</p>
                    <img class="myUp-top-down" src="../../assets/download.png">
                  </div>
                </div>
              </el-row>
            </el-row>
            <el-row v-show="fireUrl" :key="'d'+index" v-for="(item2,index) in fireUrl">
              <el-row class="myUploadPanelRow" type="flex">
                <p class="myUp-top-fj">附件</p>
                <div class="myUp-top" @click="downloadtext(item2.attachment_url, item2.attachment_name)">
                  <div class="myUp-top-title">
                    <img class="myUp-top-text" src="../../assets/textcopy.png">
                    <p class="myUp-top-name">{{item2.attachment_name}}</p>
                    <img class="myUp-top-down" src="../../assets/download.png">
                  </div>
                </div>
              </el-row>
            </el-row>
          </el-row>
          <el-button class="myUp-btn" @click="handleSubmit(item.student_homework_id)" >提交</el-button>
          <div style="display:flex" >
            <upload  :maxFileCount="2" :maxFileSize="'300'" :homeworkId="item.task_id" :uploadConfig="uploadConfig" :btnname="0" v-on:uploadComplete="uploadComplete" />
            <upload  :maxFileCount="2" :maxFileSize="'300'" :homeworkId="item.task_id" :uploadConfig="uploadConfig" :btnname="1" v-on:uploadComplete="uploadComplete" />
          </div>
          <span style="font-size: 14px;color: #ff2f1f;">*请将作业附件命名为：姓名+课程名称+作业名称</span>
          </div>
        </el-row>
      </el-row>
    </el-tab-pane>
    <el-tab-pane v-if="doc_list2.length>0" name="offline_book">
      <span :class="tabspan == 2 ? 'spanactive':''" slot="label" class="tab">
        <el-badge :is-dot='docu2_style != 0' > 资料 </el-badge>
      </span>
      <data-datum></data-datum>
    </el-tab-pane>
    <id-dialog v-show="idDialogVisible" @isshowDia="isShowlogs"></id-dialog>
    <div class="showids"  v-show="idDialogVisibless">
      <div class="showids_mainss">
        <div  class="showids_main_titless">
          <img @click="idDialogVisibless = false" src="../../assets/close2.png" alt="">
        </div>
        <img class="go_school_img" src="../../assets/goschool.png" alt="">
        <div class="go_school_ok">
          <p class="school_ok">预约成功</p>
          <p>您已预约《{{offlineTitile}}》</p>
          <p>别忘了在规定时间参加培训哦！</p>
        </div>
        <button @click="idDialogVisibless = false" class="go_school_button">知道了</button>
      </div>
    </div>
    <div class="showids" v-show="nexttimes">
      <div class="nexttime">
      <div class="nexttime_top">
        <p>提示</p>
        <img @click="nexttimes = false" src="../../assets/close2.png" alt="">
      </div>
      <p class="sure_you">您不参加这期培训吗？</p>
      <div class="nexttime_but">
        <button @click="nexttimes = false" class="next_btn1">取消</button>
        <button @click="nextsure()" class="next_btn2">确定</button>
      </div>
    </div>
    </div>
    <div v-show="callback" class="checkBack">
      <div class="checkBackmian">
        <div class="chaeckBackheader">
          <p>提 示</p>
          <img @click="callback = false" src="../../assets/close2.png" alt="">
        </div>
        <p class="sure">是否确定撤回作业？</p>
        <div class="checkBackbutton">
          <button @click="callback = false">取 消</button>
          <button @click="homworkback()" style="background: #239BF9;color: #FFFFFF;">确 定</button>
        </div>
      </div>
    </div>
  </el-tabs>
</template>
<script>
import dateFormat from "../../helper/dateFormat";
import { mapState, mapActions, mapGetters } from "vuex";
import * as CurrApi from "../../api/curriculum";
import LoadingIndicator from "../../components/LoadingIndicator";
import DateCountDown from "../../components/DateCountDown";
import * as MyCurrApi from "../../api/my_curriculum";
import EmptyTemplate from "../../components/EmptyTemplate";
import api from "../../api/config";
import * as CurriculumAPIs from "../../api/my_curriculum";
import { MessageBox } from "element-ui";
import { testUrl } from "../../config";
import axios from "axios";
import Datum from "../public_user_center/Download.vue";
import upload from "../../components/Upload.vue";
import * as AuthApi from '../../api/user';
import { withdrawHomework } from "../../api/my_work";
import IdDialog from "../../components/IdDialog.vue";
export default {
  data() {
    return {
      tabspan:0,
      callback:false,
      selectedTab: "offline-course",
      idx: "",
      isShow: "",
      dialogFormVisible: false,
      form: {
        name: "",
        idcard: "",
        phone: "",
        email: "",
        estimate_set_out_time: "",
        estimate_set_out_province_id: "",
        estimate_set_out_city_id: ""
      },
      offline_term_id: "",
      pickerOptions0: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        }
      },
      rules: {
        name: [
          {
            required: true,
            message: "请输入真实姓名",
            trigger: "blur"
          }
        ],
        idcard: [
          {
            required: true,
            message: "请输入18位身份证号",
            trigger: "blur"
          },
          {
            pattern: /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/,
            message: "请输入有效的身份证号",
            trigger: "blur"
          }
        ],
        phone: [
          {
            required: true,
            message: "请输入11位手机号",
            trigger: "blur"
          },
          {
            pattern: /^1[3|4|5|7|8][0-9]\d{4,8}$/,
            message: "请输入有效的电话号",
            trigger: "blur"
          }
        ],
        email: [
          {
            required: true,
            message: "请输入常用邮箱",
            trigger: "blur"
          },
          {
            type: "email",
            message: "请输入正确的邮箱地址",
            trigger: "blur"
          }
        ],
        estimate_set_out_time: [
          {
            required: true,
            message: "请选择日期",
            trigger: "change",
            type: "date"
          }
        ]
      },
      msglength: "",
      curriculum_offlines: [],
      Dataindex: "",
      submitText: "",
      fireUrl: [],
      uploadConfig: {
        bucket: "jhyl-static-file",
        dir: "user_task",
        type: 1
      },
      lookstate:"",
      idDialogVisible:false,
      idDialogVisibless:false,
      offlineTitile:"课件",
      nexttimes:false,
      nexttimesid:0,
      curriculum_offlines_state:0,
      student_homework_answer_id:0
    };
  },
  filters: {
    formatTime(value) {
      return dateFormat(value, "YYYY-MM-DD") == "Invalid date" ? "0000-00-00" : dateFormat(value, "YYYY-MM-DD");
    }
  },
  mounted() {
    this.updateListDatas(this.selectedTab, this.projectId);
    this.updateListDatas("offline", this.projectId);
    this.getOfflineHomework();
    this.queryOfflineCourseList(1);
    CurriculumAPIs.myProductDetail().then(res => {
      this.renderMenus(res);
      this.$forceUpdate();
    });
    this.get_document_list({type: 'underline'})
  },
  computed: {
    ...mapState({
      doc_list2: state => state.download.documentList2,
      onlineCourses: state => state.course.online_courses,
      offlineCourses: state => state.course.offline_courses,
      offlineCoursesState: state => state.course.offline_courses_state,
      projectId: state => state.course.currentProjectID,
      user_info: state => state.auth.userInfo,
      currentProductID: state => state.course.currentProductID,
      isbuy: state => state.course.isbuy,
      docu2_style: state => state.download.docu2_style,
      auth: state => state.auth.userInfo,
      productx_id:state => state.change_id.productx_id
    }),
    changeIDs(){
      return this.$store.state.change_id.productx_id
    }
  },
  watch: {
    projectId() {
      this.updateListDatas(this.selectedTab, this.projectId);
    },
    changeIDs(curVal, oldVal){
      this.updateListDatas(this.selectedTab, this.projectId);
      this.updateListDatas("offline", this.projectId);
      this.getOfflineHomework();
      this.queryOfflineCourseList(1);
      CurriculumAPIs.myProductDetail().then(res => {
        this.renderMenus(res);
        this.$forceUpdate();
      });
      this.get_document_list({type: 'underline'})
    }
  },
  methods: {
    ...mapActions(["get_document_list"]),
    homworkback(){
      withdrawHomework(this.student_homework_answer_id).then(res => {
        if (res.data.res_code == 1) {
          this.callback = false
          this.getOfflineHomework()
        }
      })
    },
    /**
     * 报名功能
     *
     * @function submitForm
     * @param  {object} formName
     */
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          api.post("offline_term_receipt/add_receipt", {
              offline_term_id: this.offline_term_id,
              name: this.form.name,
              idcard: this.form.idcard,
              phone: this.form.phone,
              email: this.form.email,
              estimate_set_out_province_id: this.form.estimate_set_out_province_id,
              estimate_set_out_city_id: this.form.estimate_set_out_city_id,
              estimate_set_out_time: this.form.estimate_set_out_time
            })
            .then(res => {
              if (res.data.res_code == 1) {
                MessageBox.alert("报名成功", "提示", { confirmButtonText: "确定" });
              }
            });
        }
      });
    },
    /**
     * @function goJoin
     * @param  {number} v {offlineCourses.list.id}
     */
    goJoin(v) {
      this.dialogFormVisible = true;
      this.offline_term_id = v;
    },
    downloads(url) {
        let link = document.createElement("a");
        link.style.display = "none";
        link.href = url;
        link.setAttribute("download", '');
        document.body.appendChild(link);
        link.click();
    },
    downloadtext(url, name) {
      this.$config.sendLogTypes(1)
      this.$config.downloadFlie(url, name)
    },
    onTabChanged(tab, event) {
      this.tabspan = tab.index
      this.updateListDatas(tab.name, this.projectId);
    },
    /**
     * 展开选项卡
     *
     * @function handleUnflolded
     */
    handleUnflolded(id) {
      if (this.lookstate == id) {
        this.lookstate = ''
      }else{
        this.lookstate = id
        api.post("/product/curriculum_offline/checkSubject",{
          token: getCookies("met_web_token"),
          subject_id:id
        })
      }
    },
    jsonParse(str) {
      return str && JSON.parse(str);
    },
    handleExpand(item) {
      // console.log(item);
    },
    /**
     * 更新项目信息
     *
     * @function updateListDatas
     * @param  {object} tabName   {this.selectedTab}
     * @param  {number} projectId {this.projectId}
     */
    updateListDatas(tabName, projectId) {
      this.isShow = tabName;
      if (tabName === "online") {
        if (this.onlineCourses.length == 0) {
        }
      } else if (tabName === "offline") {
        if (
          !this.offlineCourses.length &&
          !(this.offlineCourses.list && this.offlineCourses.list.length)
        ) {
          // this.queryOfflineCourseList(projectId);
        }
      }
    },
    ...mapActions([ "renderMenus", "queryOfflineCourseList", "changeofflineCourses", "changeGotoSchool" ]),
    jumpOnlineClass() {
      window.location.href = "/onlineclass?product_id=9";
    },
    gotoschool(name, id) {
      if (getCookies('integrated') == 'true') {
        CurrApi.studentTermAccept(id).then(res => {
        if (res.data.res_code === 1) {
          this.offlineTitile = name
          this.idDialogVisibless = true
          this.changeGotoSchool(id);
        } else {
          MessageBox.alert(res.data.msg, "提示", {
            confirmButtonText: "确定",
            callback: action => {}
          });
        }
      });
      }else{
        this.idDialogVisible = true
      }
    },
    nexttime(id) {
      if (getCookies('integrated') == 'true') {
        this.nexttimesid = id
        this.nexttimes = true
      }else{
        this.idDialogVisible = true
      }
    },
    nextsure(){
       CurrApi.studentTermReject(this.nexttimesid).then(res => {
        if (res.data.res_code === 1) {
          this.changeofflineCourses(this.nexttimesid);
          this.nexttimes = false
        } else {
          MessageBox.alert(res.data.msg, "提示", {
            confirmButtonText: "确定",
            callback: action => {}
          });
        }
      });
    },
    getOfflineHomework() {
      CurrApi.offlineHomework().then(res => {
        if (res.data.res_code == 1 && res.data.data.length != 0) {
          this.curriculum_offlines = res.data.data.data;
          // 作业上方小红点
          this.curriculum_offlines_state = res.data.data.uncheck_homework_num
        } else {
          this.curriculum_offlines = [];
        }
      });
    },
    handleShowData(id) {
      if (this.Dataindex == id) {
        this.Dataindex = 0;
      } else {
        this.Dataindex = id;
      }
      api
        .post("/product/homework/check_homework", {
          id: id,
          token: getCookies("met_web_token")
        })
        .then(res => {
          if (document.getElementById("point" + id)) {
            document.getElementById("point" + id).style.display = "none";
          }
        });
    },
    uploadComplete(taskid, fileInfo) {
      this.urlarr = {
        attachment_name: fileInfo.name,
        attachment_url: fileInfo.url
      };
      this.fireUrl.push(this.urlarr);
    },
    handleSubmit(id) {
      if (getCookies('integrated') == 'true') {
        this.$config.sendLogTypes(1)
         CurriculumAPIs.sendOfflineHomeWork(
        id,
        this.submitText,
        this.fireUrl
      ).then(res => {
        if (res.data.res_code == 1) {
          this.$message({
              message: "提交成功！",
              type: "success"
            });
          this.getOfflineHomework()
        } else {
          MessageBox.alert(res.data.msg, "提示", { confirmButtonText: "确定" });
        }
      });
      }else{
        this.idDialogVisible = true
      }
    },
    goinfo(){
      this.$router.push({ name:"personal-info" })
    },
    isShowlogs(payload) {
      this.idDialogVisible = payload
    }
  },
  components: {
    "empty-msg": EmptyTemplate,
    loadingIndicator: LoadingIndicator,
    "date-count-down": DateCountDown,
    "data-datum": Datum,
    upload: upload,
    "id-dialog": IdDialog
  }
};
</script>
<style lang="less" scoped>
.makes{
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #ffffff;
  letter-spacing: 1px;
  width:120px;
  height:34px;
  opacity: 0.5;
  border-radius: 2px;
  margin-top: 10px;
  cursor: pointer;
  outline: none;
}
.make-appointment{
  .makes;
  background: #4098FF;
}
.make-join{
  .makes;
  background: #ACACAC;
}
.make-class{
  border: 1px solid #ffffff;
  border-radius: 2px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #ffffff;
  letter-spacing: 1px;
  background-color:#3daaff !important;
  width:120px;
  height:34px;
  border-radius: 2px;
  cursor:pointer;
  border-radius: 2px;
  margin-top: 10px;
  outline: none;
}
.next-appointment{
  margin-right:18px;
  border: 1px solid #3daaff;
  border-radius: 2px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #3daaff;
  letter-spacing: 1px;
  background-color:#ffffff !important;
  width:120px;
  height:34px;
  border-radius: 2px;
  cursor:pointer;
  border-radius: 2px;
  margin-top: 10px;
  outline: none;
}
.offline-tutor{
  display: flex;
  margin-top: 20px;
  &-img{
    width:50px;
    height:50px;
    border-radius: 50%;
    margin-right: 10px;
  }
  &-name{
    font-family: PingFangSC-Medium;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0.89px;
    text-align: left;
  }
  &-title{
    font-family: PingFangSC-Regular;
    font-size: 12px;
    color: #777777;
    letter-spacing: 0.86px;
    text-align: left;
  }
}
.clickableContainer {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eeeeee;
  height: 100%;
  padding: 30px 0;
}
.progress-detail {
  font-size: 14px;
  color: #3daaff;
  letter-spacing: 0;
  margin-top: 10px;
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
  width: 280px;
  height: 158px;
  border-radius: 2px;
}
.mainContent {
  margin-left: 30px;
  margin-right: 30px;
  .short-dsc {
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #333;
    letter-spacing: 1px;
    padding-top: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 60px;
  }
}
.onlineCourse {
  cursor: pointer;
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
    width: 400px;
    margin-top: 22px;
    height: 10px;
    background: #f6f6f6;
    border-width: 1px;
    border-color: #e5e5e5;
    border-style: solid;
    div {
      height: 10px;
      background-color: #3daaff;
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
    margin-right: 20px;
    width: 39.2px;
    height: 39.2px;
    border-radius: 50%;
    span {
      font-size: 40px;
    }
    .dscj-webfont-play-sign::before {
      color: #63758f;
    }
    .dscj-webfont-ok-sign::before {
      color: #3daaff;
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
  .offline-course-main-container {
    border-bottom: 0;
    .offline-course-main {
      padding: 20px 0;
      background: #ffffff;
      border-bottom: 1px solid #dddddd;
      padding-bottom: 50px;
      .offline-course-main-left {
        .offline-course-title{
          font-family: PingFangSC-Medium;
          font-size: 18px;
          color: #333333;
          letter-spacing: 1;
        }
        .offline-course-description {
          margin-top: 20px;
          span {
            margin: 0 5px 0 5px;
          }
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #8A8A8A;
          letter-spacing: 1px;
          line-height: 22px;
        }
      }
      .offline-course-main-right {
        position: relative;
        .expand-icon {
          position: absolute;
          cursor: pointer;
          right: 0;
          &::before {
            position: absolute;
            right: 0;
            top: 0;
            content: "";
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 8px solid #ccc;
          }
        }
        .offline-course-main-right-button {
          width: 80px;
          height: 34px;
          border: 1px solid #4098ff;
          border-radius: 17.5px;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #4098ff;
          letter-spacing: 0.88px;
          background: #ffffff;
          line-height: 10px;
          position: relative;
          cursor: pointer;
          outline: none;
        }
      }
    }
    .offline-course-sub-expand {
      width: 750px;
      background: #ffffff;
      .offline-course-sub-expand-main{
        padding: 20px 30px;
        margin-top: 20px;
        margin-bottom: 40px;
        border: 1px solid #f5f5f5;
        border-left: 4px solid #add3ff;
        .offline-course-sub-title{
          font-family: PingFangSC-Medium;
          font-size: 20px;
          color: #141111;
          letter-spacing: 0;
        }
        .offline-course-sub-des{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #777777;
          letter-spacing: 0;
          padding-top: 10px;
        }
        .offline-course-sub-time{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #4C4C4C;
          letter-spacing: 0;
          padding-top:20px;
          width:100%
        }
        .offline-course-sub-start{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #777777;
          letter-spacing: 0;
        }
        .offline-course-sub-end{
          font-family: PingFangSC-Regular;
          font-size: 13px;
          color: #F54802;
          letter-spacing: 0;
          text-align: right;
          margin-left:30px;
        }
      }
    }
  }
.offline-course-footer {
    margin-left: auto;
    border-bottom: 0;
    .disabled {
      background: #aeaeae;
      border: 1px solid #aeaeae;
      border-radius: 2px;
    }
  }
}
.table-main {
  margin-top: 20px;
}
.table-main table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #fafafa;
}
.table-main table th {
  border: 0;
  line-height: 40px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #777777;
  letter-spacing: 1px;
  text-align: left;
  padding-left: 30px;
}
.table-main table .tb-title {
  background: #fafafa;
  line-height: 40px;
}
.curriculums-title{
  text-overflow: ellipsis;
  width: 140px;
  overflow: hidden;
  white-space: nowrap;
}
.table-main table .tb-title th {
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #333333;
  letter-spacing: 1px;
  text-align: left;
  padding-left: 30px;
  line-height: 40px;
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
.list-top {
  background: #fcfcfc;
  margin-top: 20px;
  margin-bottom: 20px;
  padding-left: 20px;
  .list-top-title {
    margin-top: 20px;
    margin-bottom: 15px;
    margin-left: 20px;
    .top-title-desc {
      letter-spacing: 0;
      display: flex;
      font-size: 18px;
      line-height: 33px;
      font-family: PingFangSC-Medium;
      font-size: 20px;
      color: #333333;
      letter-spacing: 1px;
      margin-top: 12px;
      margin-bottom: 10px;
      .top-title-top {
        .title-top-type {
          font-family: PingFangSC-Regular;
          font-size: 18px;
          color: #3daaff;
          letter-spacing: 2.25px;
          text-align: right;
        }
      }
    }
    .top-title-msdesc {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #777777;
      letter-spacing: 0;
      line-height: 24px;
    }
    .title-top-btn {
      width: 80px;
      height: 33px;
      background: #dddddd;
      border-radius: 2px;
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #8a8a8a;
      letter-spacing: 1px;
    }
  }
  .list-top-desc {
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #777777;
    letter-spacing: 0;
    display: flex;
    .list-top-desc-main {
      display: flex;
      background: #ff5900;
      border-radius: 11px;
      border-radius: 11px;
      width: 66px;
      height: 22px;
      line-height: 22px;
      img {
        width: 10px;
        height: 12px;
        margin-top: 6px;
        margin-left: 8px;
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 13px;
        color: #ffffff;
        letter-spacing: 0;
        padding-left: 2px;
      }
    }
  }
}
.myUploadPanelRow {
  .myUp-top-fj {
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #333333;
    letter-spacing: 0;
    line-height: 40px;
    margin-right: 10px;
  }
  .myUp-top {
    display: flex;
    width: 384px;
    height: 40px;
    background: #ffffff;
    border: 1px solid #dddddd;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 20px;
    .myUp-top-title {
      margin-top: 10px;
      margin-bottom: 10px;
      margin-left: 15px;
      display: flex;
      width: 100%;
      .myUp-top-text {
        width: 18px;
        height: 20px;
        margin-right: 10px;
      }
      .myUp-top-name {
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #333333;
        letter-spacing: 0;
        width: 300px;
        overflow: hidden;
      }
      .myUp-top-down {
        width: 24px;
        height: 20px;
      }
    }
  }
}
.my-upload {
  padding-top: 20px;
  .my-upload-title {
    margin-bottom: 10px;
  }
}
.myUp-btn {
  float: right;
  margin-top: 30px;
  background: #3daaff;
  border-radius: 2px;
  width: 140px;
  height: 40px;
  font-family: PingFangSC-Medium;
  font-size: 16px;
  color: #ffffff;
  letter-spacing: 2px;
}
.my-ans {
  margin-bottom: 10px;
  margin-top: 10px;
}
.teacher-talk {
  display: flex;
  padding-top: 26px;
  .teacher-talk-title {
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #333333;
    letter-spacing: 0;
  }
  .teacher-talk-num {
    font-family: PingFangSC-Medium;
    font-size: 18px;
    color: #e24700;
    letter-spacing: 0;
  }
}
.teacher-talk-conment {
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #333333;
  letter-spacing: 1px;
  line-height: 22px;
  padding-top: 20px;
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
.headers-img {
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
.my-mian-desc {
  margin-left: 30px;
  margin-right: 30px;
  padding-bottom: 10px;
}
.myUp-btn {
  float: right;
  margin-top: 30px;
  border-radius: 2px;
  width: 150px;
  height: 34px;
  background: #4098ff;
  border: 1px solid #4098ff;
  border-radius: 4px;
  border-radius: 4px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #ffffff;
  letter-spacing: 0;
  line-height: 10px;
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
  border: 1px solid #4098ff;
  border-radius: 4px;
  border-radius: 4px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #4098ff;
  letter-spacing: 0;
  span {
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
  border: 1px solid #4098ff;
  border-radius: 4px;
  border-radius: 4px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #4098ff;
  letter-spacing: 0;
  span {
    padding-left: 12px;
  }
}
.my-ans {
  margin-top: 5px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #777777;
  letter-spacing: 1px;
  line-height: 24px;
  margin-bottom: 15px;
}
.nodownimg {
  width: 36px;
  height: 36px;
  position: absolute;
  right: 3%;
  top: 30%;
}
.point-underline {
  width: 14px;
  height: 14px;
  position: absolute;
  right: 0;
  top: 0;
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
.title-top-number{
  font-family: HelveticaNeue;
    font-size: 36px;
    color: #F54802;
    letter-spacing: 0;
    position: absolute;
    right: 10%;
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
  .showids_mainss{
    width: 380px;
    height: 360px;
    background: #ffffff;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
    border-radius: 5px;
    .showids_main_titless{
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
        width: 18px;
        height: 18px;
        margin-top: 20px;
        margin-right: 20px;
        cursor: pointer;
      }
    }
    .go_school_img{
      display: block;
      margin: 0 auto;
      margin-top: 37px;
    }
    .go_school_ok{
      p{
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #333333;
        letter-spacing: 0;
        text-align: center;
        line-height: 24px;
      }
      .school_ok{
        font-family: PingFangSC-Regular;
        font-size: 34px;
        color: #239BF9;
        letter-spacing: 0;
        text-align: center;
        margin-top: 11px;
        margin-bottom: 15px;
      }
    }
    .go_school_button{
      display: block;
      margin: 0 auto;
      width: 140px;
      height: 36px;
      border: 1px solid #239BF9;
      border-radius: 4px;
      border-radius: 4px;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #51B2FE;
      letter-spacing: 0;
      text-align: center;
      margin-top: 25px;
      cursor: pointer;
      background: #ffffff;
    }
  }
}
.nexttime{
  width: 380px;
  height: 200px;
  background: #ffffff;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  border-radius: 5px;
  .nexttime_top{
    position: relative;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 20px;
    margin-right: 20px;
    border-bottom: 1px solid #dddddd;
    p{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      text-align: center;
    }
    img{
      width: 18px;
      height: 18px;
      position: absolute;
      right: 0;
      cursor: pointer;
    }
  }
  .sure_you{
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #333333;
    letter-spacing: 1.12px;
    text-align: center;
    padding-top: 27.9px ;
    padding-bottom: 35px;
  }
  .nexttime_but{
    width: 100%;
    text-align: center;
    .next_btn1{
      border: 1px solid #28A5FA;
      border-radius: 4px;
      border-radius: 4px;
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #239BF9;
      letter-spacing: 0;
      text-align: center;
      background: #ffffff;
      width: 120px;
      height: 36px;
      margin-right: 10px;
      outline: none;
      cursor: pointer;
    }
    .next_btn2{
      background: #239BF9;
      border-radius: 4px;
      border-radius: 4px;
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #FFFFFF;
      letter-spacing: 0;
      text-align: center;
      width: 120px;
      height: 36px;
      margin-left: 10px;
      outline: none;
      cursor: pointer;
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
.tab:hover{
  color: #239EFF;
}
.spanactive{
  color: #239EFF !important;
}
</style>