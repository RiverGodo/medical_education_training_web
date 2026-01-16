<template>
  <el-tabs class="course" v-model="selectedTab" @tab-click="onTabChanged">
    <el-tab-pane name="online">
      <span slot="label" :class="tabspan == 0 ? 'spanactive':''" class="tab">
        <el-badge :is-dot='onlineVideotype != 0' class="item"> 课件 </el-badge>
      </span>
      <empty-msg v-if="student_product_state === 0">
        <p>此产品已冻结</p>
      </empty-msg>
      <empty-msg v-else-if="all_validity_term_show">
        <p>此产品已过期</p>
      </empty-msg>
      <empty-msg v-else-if="CurrData.length == 0">
        <p>
          此产品暂无线上课程， <span class="link" @click="jumpOnlineClass()">马上申请</span>
        </p>
      </empty-msg>
      <div v-else-if="showCatalog === 1">
          <catalog :isForSale="isForSale" @openAuthenticationTips="openAuthenticationTips" :changeIDs="changeIDs" :projectId="projectId"/>
      </div>
      <el-row class="onlineCourse"  v-else-if="showCatalog === 0" v-for="(item,index) in CurrData" :key="index">
        <div class="link-view" v-if="item.catalog_show_type == 2">
          <p class="link-title" :style="{color: item.is_lock ? 'rgb(180, 180, 180)' : '#212121'}">{{item.title}}</p>
          <div :class="item.chapter_list.length == (x + 1) ? '' : 'link-chapter'" v-for="(ix,x) in item.chapter_list" :key="x">
              <p v-if="item.show_mode == 0" :style="{color: ix.is_lock ? 'rgb(180, 180, 180)' : '#212121'}" class="link-text">{{ix.group_name}}</p>
              <div class="link-item" v-for="(im,m) in ix.children" :key="m">
                  <div style="flex: 1">
                    <p @click.stop="goVideo(im, index, x, m)" class="link-group-name" :class="ix.is_lock ? 'link-group-lock' : 'link-group-unlock'">
                    {{im.group_name}}<span v-if="im.type == 5">：<span class="text-italic">点击观看直播</span>
                      <span v-if="showActiveLive(im.play_start_time, im.play_end_time, im.is_lock)" style="margin-left:10px;color: red;">直播火热进行中！</span>
                    </span>
                    <span v-if="setShow(im.play_start_time)" class="link-group-name-red">直播开播时间：{{im.play_start_time}}</span>
                    </p>
                    <p v-if="setShow(im.play_start_time)" class="link-group-name-tip" :class="ix.is_lock ? 'link-group-lock' : 'link-group-unlock'">温馨提示：当前直播未开始，请在直播开始后点击链接观看直播，解锁后续的学习课程</p>
                  </div>
                  <div>
                     <div v-if="im.is_lock == false && im.finish_state == 2" class="link_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/finish.png" alt="">
                        <p>已学完</p>
                      </div>
                      <div v-else-if="im.is_lock == false && im.finish_state == 1&&isLiveLock(im)" class="link_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/ongoing.png" alt="">
                        <p>学习中</p>
                      </div>
                      <div v-else-if="im.is_lock == false && im.finish_state == 0&&isLiveLock(im)" class="link_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/nosee.png" alt="">
                        <p>已解锁</p>
                      </div>
                      <div v-else class="link_right_single">
                        <img style="width: 12px;height: 16px;" src="../../assets/course/lock.png" alt="">
                        <p>未解锁</p>
                      </div>
                  </div>
              </div>
          </div>
        </div>
        <div v-else>
        <div class="clickableContainer" >
          <el-row style="width:100%" type="flex">
            <img  class="avatar lazyload" :src="getAvatar(item.img_url)">
            <div v-if="item.total_section_count != 0" @click="onSelectCourse(item)" class="lazyplay-main">
              <img v-if="item.is_lock == false"  class="lazyplay" src="../../../static/img/playcenter.png" alt="">
              <img v-else class="lazyplay" src="../../../static/img/nodown.png" alt="">
            </div>
            <div v-else @click="noClass()" class="lazyplay-main">
              <img v-if="item.is_lock == false"  class="lazyplay" src="../../../static/img/playcenter.png" alt="">
              <img v-else class="lazyplay" src="../../../static/img/nodown.png" alt="">
            </div>
            <div class="mainContent">
              <div class="mainContent_top">
                 <p v-if="item.is_lock == false" class="title">{{item.title}}</p>
                 <p v-else style="color:#b4b4b4" class="title">{{item.title}}</p>
              <div v-if="item.is_lock == false"  class="teacher-header">
                <div class="th-main">
                  <img class="th-img" :src="item.teacher_img_url" alt="">
                  <div class="th-desc">
                    <p class="th-name">{{item.teacher_name}}</p>
                    <p class="th-type">课程讲师</p>
                  </div>
                </div>
            </div>
            <div v-else  class="teacher-header">
                <div class="th-main">
                  <img class="th-img" style="opacity: 0.6;" :src="item.teacher_img_url" alt="">
                  <div class="th-desc">
                    <p class="th-name" style="color:#b4b4b4">{{item.teacher_name}}</p>
                    <p class="th-type" style="color:#b4b4b4">课程讲师</p>
                  </div>
                </div>
            </div>
              </div>
                <div>
                  <div class="progress">
                    <div v-if="item.total_section_count != 0 && item.seen_section_count != 0" :style="{'width': item.seen_section_count/item.total_section_count*100 + '%'}"></div>
                  </div>
                  <div class="progress-end">
                    <div>
                      <div v-if="item.is_lock == false" class="progress-detail isstydu">
                        <span>已学习</span>
                        <span v-if="item.seen_section_count == 0">{{item.seen_section_count}}</span>
                        <span v-else style="color:#3daaff;">{{item.seen_section_count}}</span>/
                        <span>{{item.total_section_count}}课时</span>
                      </div>
                      <div v-else class="progress-detail isstydu">
                        <span>未解锁{{item.total_section_count}}课时</span>
                      </div>
                  </div>
                  <div class="progress-detail">
                    <div v-if="item.total_section_count == item.seen_section_count&&item.total_section_count != 0" class="isstydu-text">
                      <div v-if="item.evaluate_state&&item.is_comment === 0" class="isstydu-text-block">
                        <img src="../../assets/course/evaluation1.png" alt="">
                         <p @click="goTrining(item.id)" >未评价</p>
                      </div>
                      <div v-if="item.evaluate_state&&item.is_comment === 1" class="isstydu-text-block">
                        <img src="../../assets/course/evaluation2.png" alt="">
                         <p @click="showTrining(item)" >已评价</p>
                      </div>
                    </div>
                    <div v-else class="isstydu-text">
                       <div v-if="item.evaluate_state" class="isstydu-text-block">
                        <img src="../../assets/course/evaluation1.png" alt="">
                         <p >未评价</p>
                      </div>
                    </div>
                  </div>
                  <div class="progress-control">
                    <div @click="openCourse(index)" v-if="!item.show" class="open progress-control-single">
                      <img src="../../assets/course/open2.png" alt="">
                      <p>收起</p>
                    </div>
                    <div @click="openCourse(index)" v-else class="hide progress-control-single">
                      <img src="../../assets/course/packup2.png" alt="">
                      <p>展开</p>
                    </div>
                  </div>
                  </div>
                </div>
            </div>
          </el-row>
        </div>
        <div v-show="!item.show" class="chapter">
            <div :key="'cd'+index2" v-for="(item2,index2) in item.chapter_list" >
              <div v-show="item.show_mode == 0" @click="openList(index,index2)" class="chapter_single">
                <p>{{item2.group_name}}</p>
                <img  v-if="item2.show" src="../../assets/course/courseclose.png" alt="">
                <img  v-else src="../../assets/course/courseopen.png" alt="">
              </div>
              <div v-show="item2.show" class="section">
                  <div :key="'s'+index3" v-for="(item3,index3) in item2.children" @mouseover="handleOver(index,index2,index3,item3.is_lock)" @mouseout="handleOut(index,index2,index3,item3.is_lock)" @click.stop="goVideo(item3, index, index2, index3)" class="section_single">
                    <div class="section_single_left">
                      <div v-if="item3.type == 0" class="section_single_left_single">
                        <img :id="'showtt'+index+index2+index3" style="width: 20px;height: 20px;" src="../../assets/course/videofalse.png" alt="">
                        <img :id="'hidett'+index+index2+index3" style="display:none;width: 20px;height: 20px;"  src="../../assets/course/videotrue.png" alt="">
                      </div>
                      <div v-else-if="item3.type == 1 || item3.type == 2" class="section_single_left_single">
                        <img :id="'showtt'+index+index2+index3" style="width: 20px;height: 20px;" src="../../assets/course/testfalse.png" alt="">
                        <img :id="'hidett'+index+index2+index3" style="display:none;width: 20px;height: 20px;" src="../../assets/course/testtrue.png" alt="">
                      </div>
                      <div v-else-if="item3.type == 4" class="section_single_left_single">
                        <img :id="'showtt'+index+index2+index3" style="width: 20px;height: 20px;" src="../../assets/catalog/scorefalse.png" alt="">
                        <img :id="'hidett'+index+index2+index3" style="display:none;width: 20px;height: 20px;" src="../../assets/catalog/scoretrue.png" alt="">
                      </div>
                      <div v-else-if="item3.type == 5" class="section_single_left_single">
                        <img :id="'showtt'+index+index2+index3" style="width: 20px;height: 20px;" src="../../assets/catalog/default-link.png" alt="">
                        <img :id="'hidett'+index+index2+index3" style="display:none;width: 20px;height: 20px;" src="../../assets/catalog/active-link.png" alt="">
                      </div>
                      <div v-else class="section_single_left_single">
                        <img :id="'showtt'+index+index2+index3" style="width: 20px;height: 20px;" src="../../assets/course/workfalse.png" alt="">
                        <img :id="'hidett'+index+index2+index3" style="display:none;width: 20px;height: 20px;" src="../../assets/course/worktrue.png" alt="">
                      </div>
                    </div>
                    <p :id="'couse'+index+index2+index3" :style="item3.is_lock == true ? 'color:#999999;':''" class="section_single_title">
                      {{item3.group_name}}
                      <span v-if="item3.type == 5">：<span class="text-italic">点击观看直播</span>
                        <span v-if="showActiveLive(item3.play_start_time, item3.play_end_time, item3.is_lock)" style="margin-left:10px;color: red;">直播火热进行中！</span>
                        <span v-if="setShow(item3.play_start_time)" class="link-group-name-red">直播开播时间：{{item3.play_start_time}}</span>
                      </span>
                    </p>
                    <div class="section_single_right">
                      <div v-if="item3.is_lock == false && item3.finish_state == 2" class="section_single_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/finish.png" alt="">
                        <p>已学完</p>
                      </div>
                      <div v-else-if="item3.is_lock == false && item3.finish_state == 1 && isLiveLock(item3)" class="section_single_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/ongoing.png" alt="">
                        <p>学习中</p>
                      </div>
                      <div v-else-if="item3.is_lock == false && item3.finish_state == 0 && isLiveLock(item3)" class="section_single_right_single">
                        <img style="width: 16px;height: 16px;" src="../../assets/course/nosee.png" alt="">
                        <p>已解锁</p>
                      </div>
                      <div v-else class="section_single_right_single">
                        <img style="width: 12px;height: 16px;" src="../../assets/course/lock.png" alt="">
                        <p>未解锁</p>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
        </div>
        </div>
      </el-row>
      <el-dialog title="课程评分" :visible.sync="centerDialogVisible" width="640px" class="traindialog" center>
       <div class="tab_first question">
          <div v-for="(it, i) in evaluateTit" :key="i" class="score_train_middle_select">
              <p>{{i + 1}}. {{it[0]}}：</p>
              <div class="score_input">
                  <el-rate @change="setStar($event, i)" v-model="it[1]" />
              </div>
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
      </el-dialog>
      <el-dialog title="查看评分" :visible.sync="centerEcharts" width="640px" class="traindialog" center>
        <div class="allTraintop">
            <p class="title">{{this.traintitle}}</p>
            <p class="time">{{this.traintime}}</p>
        </div>
        <div v-for="(it, i) in evaluateView" :key="i" class="score_train_middle_select">
            <p class="evaluate-text">{{i + 1}}. {{it[0]}}：</p>
            <div class="score_input">
                <el-rate :disabled="true" v-model="it[1]" />
            </div>
        </div>
        <div v-show="this.question" class="mytext">
            <p class="title">我的意见/建议：</p>
            <p class="desc">{{this.question}}</p>
        </div>
      </el-dialog>
    </el-tab-pane>
    <el-tab-pane v-if="!onlineListState&&!isForSale" name="offline">
      <span :class="tabspan == 1 ? 'spanactive':''" slot="label" class="tab">
        <el-badge :is-dot='onlineListtype != 0' class="item"> 作业 </el-badge>
        </span>
      <div class="my-homework-view">
        <div class="common-course-list">
          <empty-msg v-if="onlineListState == true">
            <p>该项目课程暂无线上作业</p>
          </empty-msg>
          <el-row class="list-top"  v-else v-for="(item, index) in onlineList" :key="index">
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
              <span style="margin-top: 50px;" v-if="Dataindex != item.student_homework_id" class="expand-icon" @click="handleShowData(item.student_homework_id,item.homework_state)"></span>
              <span style="margin-top: 50px;" v-else class="expand-icon-blu" @click="handleShowData(item.student_homework_id,item.homework_state)"></span>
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
              <el-button :class="isDisable ? 'myUp-btn-dis' : 'myUp-btn'" :disabled="isDisable" @click="handleSubmit(item.student_homework_id)" >提交</el-button>
              <div style="display:flex;" >
                <upload @uploadDisable="uploadDisable" :maxFileCount="2" :maxFileSize="'300'"  :uploadConfig="uploadConfig" :btnname="0" v-on:uploadComplete="uploadComplete" />
                <upload @uploadDisable="uploadDisable" :maxFileCount="2" :maxFileSize="'300'"  :uploadConfig="uploadConfig" :btnname="1" v-on:uploadComplete="uploadComplete" />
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
              <el-button :class="isDisable ? 'myUp-btn-dis' : 'myUp-btn'" :disabled="isDisable" @click="handleSubmit(item.student_homework_id)" >提交</el-button>
              <div style="display:flex" >
                <upload  @uploadDisable="uploadDisable" :maxFileCount="2" :maxFileSize="'300'"  :uploadConfig="uploadConfig" :btnname="0" v-on:uploadComplete="uploadComplete" />
                <upload  @uploadDisable="uploadDisable" :maxFileCount="2" :maxFileSize="'300'"  :uploadConfig="uploadConfig" :btnname="1" v-on:uploadComplete="uploadComplete" />
              </div>
              <span style="font-size: 14px;color: #ff2f1f;">*请将作业附件命名为：姓名+课程名称+作业名称</span>
              </div>
            </el-row>
          </el-row>
        </div>
      </div>
    </el-tab-pane>
    <el-tab-pane v-if="doc_list1&&doc_list1.length>0&&!isForSale" name="datum">
      <span :class="tabspan == 2 ? 'spanactive':''" slot="label" class="tab">
        <el-badge :is-dot='docu1_style != 0' > 资料 </el-badge>
      </span>
      <data-datum></data-datum>
    </el-tab-pane>
    <id-dialog v-show="idDialogVisible" @isshowDia="isShowlogs"></id-dialog>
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
import DateCountDown from "../../components/DateCountDown";
import * as MyCurrApi from "../../api/my_curriculum";
import EmptyTemplate from "../../components/EmptyTemplate";
import api from "../../api/config";
import * as CurriculumAPIs from "../../api/my_curriculum";
import { MessageBox } from "element-ui";
import { testUrl } from "../../config";
import axios from "axios";
import { getList,withdrawHomework } from "../../api/my_work";
import * as OnlineWorkAPIs from "../../api/my_work";
import upload from "../../components/Upload.vue";
import downloadItem from "../../components/download-item";
import _remove from "lodash/remove";
import Datum from "./Download.vue";
import IdDialog from "../../components/IdDialog.vue";
import * as TaskAPIs from "../../api/my_task";
import myChart from "echarts";
import catalog from './com/catalog';
export default {
  components: {
    "empty-msg": EmptyTemplate,
    "date-count-down": DateCountDown,
    upload: upload,
    "download-item": downloadItem,
    "data-datum": Datum,
    "id-dialog": IdDialog,
    catalog
  },
  data() {
    return {
      isForSale: false,
      all_validity_term_show: false,
      evaluateView: [],
      progresshide:false,
      sectiontype:false,
      student_product_state: null,
      showCatalog: null,
      evaluateTit: [],
      callback:false,
      selectedTab: "online",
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
      isDisable: false,
      msglength: "",
      type: "",
      displayType: "",
      max_file_size: 1024 * 1000,
      dialogVisible: false,
      read_over_content: "",
      uploadConfig: {
        bucket: "jhyl-static-file",
        dir: "user_task",
        type: 1
      },
      showData: "",
      Dataindex: "",
      CurrData: {},
      onlineVideotype:0,
      fireUrl: [],
      submitText: "",
      urlarr: {},
      onlineList: [],
      onlineListtype:0,
      onlineListState: true,
      headerImg:'',
      idDialogVisible:false,
      student_homework_answer_id:0,
      message: '',
      centerDialogVisible:false,
      radio1: "",
      radio2: "",
      radio3: "",
      radio4: "",
      radio5: "",
      question:"",
      centerEcharts:false,
      traintime:"",
      traintitle:"",
      proid:0,
      tabspan:0,
      courseOpenList:[]
    };
  },
  mounted() {
    this.getScoreState()
    this.updateListDatas(this.selectedTab, this.projectId);
    this.updateListDatas(this.selectedTab, this.projectId);
    this.getCurrim();
    this.headerImg =  getCookies("head_img_url")
    this.$on('bridge',(val)=>{
                this.childAction(val);
            });    
    if(window.location.href.includes('onlinename')){
        const ITEM_URL = window.location.href.split('onlinename=')[1]
        if(ITEM_URL == 'offline') this.onTabChanged({name: 'offline', index: '1'})
        if(ITEM_URL == 'datum') this.onTabChanged({name: 'datum', index: '2'})
    }
  },
  computed: {
    ...mapState({
      doc_list1: state => state.download.documentList1,
      onlineCourses: state => state.course.online_courses,
      offlineCourses: state => state.course.offline_courses,
      offlineCoursesState: state => state.course.offline_courses_state,
      projectId: state => state.course.currentProjectID,
      user_info: state => state.auth.userInfo,
      currentProductID: state => state.course.currentProductID,
      isbuy: state => state.course.isbuy,
      auth: state => state.auth.userInfo,
      docu1_style: state => state.download.docu1_style,
      productx_id:state => state.change_id.productx_id
    }),
    tasksState() {
      return this.type === "task"
        ? this.$store.state.course.tasks_state
        : this.$store.state.course.homeworks_state;
    },
    listState() {
      return this.type === "homework"
        ? this.$store.state.course.homeworks_state
        : this.$store.state.course.tasks_state;
    },
    changeIDs(){
      return this.$store.state.change_id.productx_id
    }
  },
  watch: {
    projectId() {
      this.updateListDatas(this.selectedTab, this.projectId);
    },
    $route(to, from) {
      this.type = "homework";
      this.setDisplayType(this.type);
    },
    changeIDs(curVal, oldVal){
      this.getScoreState()
      this.updateListDatas(this.selectedTab, this.projectId);
      this.updateListDatas(this.selectedTab, this.projectId);
      this.getCurrim();
      this.headerImg = getCookies("head_img_url")
    }
  },
  methods: {
    ...mapActions(["get_document_list", "renderMenus", "queryOfflineCourseList", "setUploadFile"]),
    openAuthenticationTips(){
      this.idDialogVisible = true
    },
    showActiveLive(startTime, endTime, lock){
        return lock == false&&(new Date(startTime)< new Date()&&new Date() < new Date(endTime))
    },
    setStar(val, i){
        this.evaluateTit[i][1] = val
        this.evaluateTit[i][2] = val*2
    },
    setShow(t){
      if(t){
        const now = new Date().getTime()
        const time = new Date(t).getTime()
        if(now < time) return true
        else return false
      }else return false
    },
    isLiveLock(t){
      if(t.unlock_type == 1){
          return !t.is_lock&&!this.setShow(t.unlock_time)
      }else return true
    },
    getCourseLen(i){
      let len = 0
      this.CurrData.map((t, l) => {
        if(l < i){
          len += t.chapter_list.length
          if(t.chapter_list.length>0){
            t.chapter_list.map((it) => {
              len += it.children.length
            })
          }
        }
      })
      return len
    },
    async goVideo(it, i, x, m) {
      let f2 = () => {
         let da = {
            curriculum_catalog_id: parseInt(it.id),
            curriculum_id: parseInt(it.curriculum_id),
            product_id: +getCookies("PRODUCTID"),
            rate_state: 0,
            student_catalog_ids: [+it.id]
          };
          PostData("video/video/catalog_record_change", da).then(r => {
            if (r.res_code == 1) {
              if(it.type == 5&&it.link_url){
                sessionStorage.setItem('DirectCompletion', 1)
              }
              const courseLen = i > 0 ? this.getCourseLen(i) : i
              const scorllHeight = (courseLen + x + m + 1) * 40 + 62;
              sessionStorage.setItem('VIDEOSCROLLTOP',scorllHeight)
              this.$config.sendLogTypes(1);
              window.location.href = "/course-detail?curid=" + `${it.curriculum_id}` + "&product_id=" + `${getCookies("PRODUCTID")}`;
            }
          });
      }
      let f1 = async () => {
        if(this.isForSale){
          this.forSaleTipe()
        }else{
          if (getCookies('integrated') == 'true') {
            if (it.is_lock || !it.is_lock&&this.setShow(it.unlock_time)&&it.unlock_type == 1) {
              if(this.setShow(it.play_start_time)){
                this.$message({
                  dangerouslyUseHTMLString: true,
                  message: `当前课程为直播课程，请于<span style="color: red">${it.play_start_time}</span>之后进行直播课程的学习`
                });
              }else this.$message("暂未解锁 ！");
            }else {
              if(it.type == 5&&it.link_url){
                let url = (it.link_url.includes('https://') || it.link_url.includes('http://')) ? it.link_url : 'http://' + it.link_url
                if(it.is_mudo == 1 && it.author_key){
                  await this.$config.openLink(url.split('?'), it.id)
                  await f2()
                }else {
                  await window.open(url)
                  await f2()
                }
              }else await f2()
            }
          }else this.idDialogVisible = true
        }
      }
      await f1()
    },
    uploadDisable(){
      this.isDisable = true
    },
    handleOver(d,s,m,lock){
      if (!lock) {
        document.getElementById('showtt'+d+s+m).style.display = 'none'
        document.getElementById('hidett'+d+s+m).style.display = 'block'
        document.getElementById('couse'+d+s+m).style.color = '#239BF9'
      }
    },
    handleOut(d,s,m,lock){
      if (!lock) {
        document.getElementById('showtt'+d+s+m).style.display = 'block'
        document.getElementById('hidett'+d+s+m).style.display = 'none'
        document.getElementById('couse'+d+s+m).style.color = '#333333'
      }
    },
    openCourse(i){
      this.CurrData[i].show = !this.CurrData[i].show
      this.$forceUpdate()
    },
    openList(i,d){
      this.CurrData[i].chapter_list[d].show = !this.CurrData[i].chapter_list[d].show
      this.$forceUpdate()
    },
    setTermTimeShow(t){
        if(t){
          const now = new Date().getTime()
          const time = new Date(t).getTime()
          return now > time
        }else return false
    },
    forSaleTipe(){
      const h = this.$createElement;
      this.$msgbox({
        customClass: 'for-sale-courses',
        title: '', 
        message: h('p', {style: {textAlign: 'left', fontSize: '18px', textAlign: 'center',color: '#333'}}, '当前课程暂未开放学习'),
        showConfirmButton: false
      });
    },
    getScoreState(){
      CurriculumAPIs.myProductDetail().then(r => {
        this.showCatalog = r.data.data.product_base_info[0].online_show_mode
        this.student_product_state = r.data.data.product_base_info[0].student_product_state
        this.all_validity_term_show = this.setTermTimeShow(r.data.data.product_base_info[0].all_validity_term_value)
        this.isForSale = r.data.data.product_base_info[0].product_state == 4
        this.getOnlineWork();
        this.get_document_list({type: 'online'})
      })
    },
    homworkback(){
      withdrawHomework(this.student_homework_answer_id).then(res => {
        if (res.data.res_code == 1) {
          this.callback = false
          this.getOnlineWork()
        }
      })
    },
    noClass(){
      this.$message({ message: "暂无课程章节！", type: "error" });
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
                MessageBox.alert("报名成功", "提示", {
                  confirmButtonText: "确定",
                  callback: action => {}
                });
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
    /**
     * 跳转报名页面
     *
     * @function goSignUp
     */
    goSignUp() {
      this.$router.push({ path: "/application" });
    },
    /**
     * 跳转课程报名
     *
     * @function gotoApplication
     */
    gotoApplication() {
      this.$router.push({ path: "/mrzx-employment" });
    },
    onTabChanged(tab, event) {
      this.selectedTab = tab.name
      this.tabspan = tab.index
      this.updateListDatas(tab.name, this.projectId);
    },
    /**
     * 展开选项卡
     *
     * @function handleUnflolded
     */
    handleUnflolded(e) {
      var target = e.target || e.srcEelement;
      var ex = target.parentNode.parentNode.parentNode.getElementsByClassName( "el-row offline-course-sub-expand" )[0];
      if (ex) {
        if (ex.style.display == "none") {
          ex.style.display = "block";
        } else {
          ex.style.display = "none";
        }
      }
    },
    /**
     * @function getAvatar
     * @param  {object} item {用户信息}
     */
    getAvatar(item) {
      var url = item;
      return url ? url : "../../assets/img/icon/default-header.jpg";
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
        if (!this.offlineCourses.length && !(this.offlineCourses.list && this.offlineCourses.list.length)) {
          // this.queryOfflineCourseList(projectId);
        }
      }
    },
    onSelectCourse(item) {
      if(this.isForSale){
        this.forSaleTipe()
      }else{
        if (item.is_lock == true) {
          MessageBox.alert( "此课程暂未开启", "提示", {
              confirmButtonText: "确定",
              callback: action => {}
          });
          return;
        } else {
          if (getCookies('integrated') == 'true') {
            api.post('/product/curriculum_online/check',{
              student_online_id:item.student_online_id,
              token:getCookies("met_web_token")
            }).then( res => {
              this.$config.sendLogTypes(1)
              window.location.href = "/course-detail?curid=" +`${item.id}` +"&product_id=" +`${getCookies("PRODUCTID")}`
            })
          }else{
            this.idDialogVisible = true
          }
        }
      }
    },
    jumpOnlineClass() {
      window.location.href = "/onlineclass?product_id=9";
    },
    ensureClick(item, row) {
      this.setUploadFile({ router: "homework", item, row });
    },
    handleClickPing(v) {
      if (v != "") {
        this.dialogVisible = true;
        this.read_over_content = v;
      }
    },
    uniqueNumber(v) {
      var res = [];
      var json = {};
      for (var i = 0; i < v.length; i++) {
        if (!json[v[i]]) {
          res.push(v[i]);
          json[v[i]] = 1;
        }
      }
      return res;
    },
    /**
     * 设置类型
     *
     * @function setDisplayType
     * @param  {string} type {(homework = 作业)|(task = 任务)}
     */
    setDisplayType(type) {
      this.displayType =
        type === "homework" ? "作业" : type === "task" ? "任务" : "";
    },
    showDataDetail(props) {
      return !!(props && props.row);
    },
    /**
     * 我上传的文件，如果有则返回true,如果没有则返回false
     *
     * @function isMyUploadsExist
     * @param  {string} files {文件}
     */
    isMyUploadsExist(files) {
      if (files) {
        if (JSON.parse(files).length > 0) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    /**
     * 删除上传文件
     *
     * @function handleRemoveFile
     * @param  {string} fileInfo {文件信息}
     * @param  {array} task     {任务信息}
     */
    handleRemoveFile(fileInfo, task) {
      let uploadFiles = [];
      if ( task.detail.user_upload_files && task.detail.user_upload_files.length > 0) {
        uploadFiles = JSON.parse(task.detail.user_upload_files);
        _remove(uploadFiles, function(n) {
          return fileInfo.url == n.url;
        });
        if (uploadFiles.length == 0) {
          this.setUploadFile({
            router: "homework",
            item: fileInfo,
            row: task,
            isNone: 1
          });
        }
      }
    },
    uploadComplete(fileInfo) {
      this.urlarr = {
        attachment_name: fileInfo.name,
        attachment_url: fileInfo.url
      };
      this.isDisable = false
      this.fireUrl.push(this.urlarr);
    },
    jsonParse(str) {
      return str && JSON.parse(str);
    },
    /**
     * 根据状态改变icon
     *
     * @function handleStatus
     * @param  {number} state
     */
    handleStatus(state) {
      switch (state) {
        case 1:
          return {
            name: "未上传",
            icon: ""
          };
        case 2:
          return {
            name: "已上传",
            icon: "dscj-webfont-ok-sign green"
          };
        case 3:
          return {
            name: "已通过",
            icon: "dscj-webfont-ok-sign green"
          };
        case 4:
          return {
            name: "未通过",
            icon: "dscj-webfont-minus-sign orange"
          };
        default:
          return {
            name: "未完成",
            icon: ""
          };
      }
    },
    handleShowData(id,state) {
      if (this.Dataindex == id) {
        this.Dataindex = 0;
      } else {
        this.Dataindex = id;
      }
      api.post('/product/homework/check_homework',{
        id:id,
        homework_state:state,
        token:getCookies("met_web_token")
      }).then( res => {
        if (document.getElementById('point'+id)) {
          document.getElementById('point'+id).style.display = "none"
        }
      })
    },
    getCurrim() {
      CurriculumAPIs.get_my_advance_list().then(res => {
        this.CurrData = res.data.data[0].online_list;
        this.CurrData.map((t,i) => {
          t.show = true;
          t.chapter_list.map((n,b) => {
            n.show = true;
          })
        })
        // console.log(this.CurrData);
        this.onlineVideotype = res.data.data.length > 0 ? res.data.data[0].online_uncheck_num : 0
      });
    },
    handleSubmit(id) {
      if (getCookies('integrated') == 'true') {
        CurriculumAPIs.sendHomeWork(id, this.submitText, this.fireUrl).then(
        res => {
          if (res.data.res_code == 1) {
            this.$config.sendLogTypes(1)
            this.$message({
              message: "提交成功！",
              type: "success"
            });
            this.getOnlineWork()
          } else {
            MessageBox.alert("请填写必要信息！", "提示", {
              confirmButtonText: "确定",
              callback: action => {
              }
            });
          }
        }
      );
      }else{
        this.idDialogVisible = true
      }
    },
    downloadtext(url, name) {
      this.$config.sendLogTypes(1)
      this.$config.downloadFlie(url, name)
    },
    getOnlineWork() {
      OnlineWorkAPIs.getList().then(res => {
        if (
          res.data.res_code == 1 &&
          res.data.data.data != "" &&
          res.data.data.data.length != 0
        ) {
          this.onlineListState = false;
          // 作业上方小红点
          this.onlineListtype = res.data.data.uncheck_homework_num
          this.onlineList = res.data.data.data;
          for (let i = 0; i < res.data.data.length; i++) {
            let adds = document.createElement("div")
            adds.innerHTML = res.data.data[i].homework_desc
            this.onlineList[i]["desc"] = (adds.innerText)
          }
        } else {
          this.onlineListState = true;
        }
      });
    },
    goinfo(){
      this.$router.push({ name:"personal-info" })
    },
    childAction(val='hello world'){
      this.idDialogVisible = true
    },
    isShowlogs(payload) {
      this.idDialogVisible = payload
    },
    goTrining(id){
      this.proid = id
      this.centerDialogVisible = true
      this.getCurriculumEvaluate(id)
    },
    getCurriculumEvaluate(id){
      this.evaluateTit = []
      CurrApi.getEvaluateByProduct(+getCookies("PRODUCTID"), id).then(res => {
        res.data.data.curriculum_evaluate.map((t, i) => {
         this.evaluateTit.push([t.evaluate_content, 0, 0, t.id])
        })
      })
    },
    showTrining({id, comment_list, comment, title, comment_time}){
      this.centerEcharts = true
      this.proid = id
      this.question = comment
      this.evaluateView = []
      this.traintitle = title
      this.traintime = comment_time
      CurrApi.getEvaluateByProduct(+getCookies("PRODUCTID"), id).then(res => {
        res.data.data.curriculum_evaluate.map((t, i) => {
         this.evaluateView.push([t.evaluate_content, comment_list[i].stars_num])
        })
      })
      console.log(this.evaluateView,'HBB')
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
        console.log(d,'KMM')
        if(!d[1].includes(0)){
          TaskAPIs.getScore(this.proid,d[0],this.question).then(res => {
            if (res.data.res_code == 1) {
              this.$message({  message: '评价成功!',  type: 'success' });
              this.question = ""
              this.centerDialogVisible = false
              this.getCurrim();
              this.$forceUpdate();
            }else{
              this.centerDialogVisible = false
            }
          })
        }else this.$message({ message: '请完成课程评分选项!',  type: 'warning' });
    }
  },
};
</script>
<style>
.for-sale-courses > .el-message-box__header{
  padding: 10px !important;
}
.for-sale-courses > .el-message-box__header > .el-message-box__headerbtn{
  z-index: 3000 !important;
}
</style>
<style lang="less" scoped>
.text-italic{
  font-style: italic;
  text-decoration: underline
}
.evaluate-text{
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #333333;
  margin-bottom: 10px;
}
.link-group-name{
  font-size: 14px;
  letter-spacing: 0;
  line-height: 24px;
  margin-bottom: 10px;
  margin-left: 20px;
  cursor: pointer;
}
.link-group-name-red{
  .link-group-name;
  color: red;
}
.course {
  .link-view{
    padding: 20px 20px 20px 0;
    border-bottom: 1px solid #E7E7E7;
    .link-title{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      letter-spacing: 0;
      line-height: 24px;
      font-weight: 900;
      padding-bottom: 10px;
      border-bottom: 1px solid #f0f0f7;
      margin-bottom: 10px;
    }
    .link-chapter{
      border-bottom: 1px solid #f0f0f7;
      margin-bottom: 10px;
    }
    .link-text{
      font-family: PingFangSC-Medium;
      font-size: 16px;
      letter-spacing: 0;
      line-height: 24px;
      font-weight: 900;
      margin-bottom: 10px;
    }
    .link-group-unlock{
      color: #212121
    }
    .link-group-lock{
      color: rgb(180,180,180)
    }
    .link-item{
      display: flex;
    }
    .link_right_single{
      display: flex;
      align-items: flex-start;
    }
    .link-group-name-tip{
      .link-group-name;
    }
    .link-group-name:hover{
      color: #239BF9
    }
  }
  .clickableContainer {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #E7E7E7;
    height: 100%;
    padding: 20px 0;
    overflow: hidden;
    padding-right: 20px;
  }
  .progress-end{
    display: flex;
    align-items: center;
    margin-top: 20px;
  }
  .progress-detail {
    font-size: 14px;
    color: #3daaff;
    letter-spacing: 0;
    // margin-top: 20px;
    display: flex;
    align-items: center;
    .isstydu-text{
      display: flex;
      margin-left: auto;
      .isstydu-text-block{
        display: flex;
        align-items: center;
        cursor: pointer;
        img{
          width: 16px;
          height: 16px;
          margin-right: 5px;
        }
        p{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
          line-height: 16px;
        }
      }
      // p{
      //   background: #E2F3FF;
      //   border-radius: 11px;
      //   border-radius: 11px;
      //   font-family: PingFangSC-Regular;
      //   font-size: 14px;
      //   color: #239BF9;
      //   letter-spacing: 1px;
      //   text-align: center;
      //   width: 60px;
      //   height: 22px;
      //   margin-left: 10px;
      //   line-height: 22px;
      //   cursor: pointer;
      // }
    }
  }
  .progress-control{
    margin-left: auto;
    .progress-control-single{
      display: flex;
      align-items: center;
      cursor: pointer;
      img{
        width: 16px;
        height: 16px;
        margin-right: 5px;
      }
      p{
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #999999;
        letter-spacing: 0;
      }
    }
  }
  .isstydu{
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #B4B4B4;
    letter-spacing: 1px;
    text-align: left;
    display: flex;
    // width: 372px;
    margin-right: 30px;
    .isstydu-text{
      display: flex;
      margin-left: auto;
      .isstydu-text-block{
        display: flex;
        align-items: center;
        img{
          width: 16px;
          height: 16px;
          margin-right: 5px;
        }
        p{
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
        }
      }
      // p{
      //   background: #E2F3FF;
      //   border-radius: 11px;
      //   border-radius: 11px;
      //   font-family: PingFangSC-Regular;
      //   font-size: 14px;
      //   color: #239BF9;
      //   letter-spacing: 1px;
      //   text-align: center;
      //   width: 50px;
      //   height: 22px;
      //   margin-right: 10px;
      //   line-height: 22px
      // }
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
    min-width: 176px;
    min-height: 99px;
    max-width: 176px;
    max-height: 99px;
    width: 176px;
    border-radius: 2px;
  }
  .mainContent {
    margin-left: 20px;
    width: 100%;
    .mainContent_top{
      display: flex;
      align-items: flex-start;
    }
    .short-dsc {
      padding-top: 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      opacity: 0.6;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      letter-spacing: 1px;
    }
    .title{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      line-height: 24px;
      font-weight: 900;
      // margin-bottom: 20px;
    }
  }
  .onlineCourse {
    // .title {
    //   min-width: 300px;
    //   max-width: 500px;
    //   font-size: 18px;
    //   line-height: 24px;
    //   color: #141111;
    //   white-space: nowrap;
    //   overflow: hidden;
    //   text-overflow: ellipsis;
    // }
    .progress {
      // width: 360px;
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
  // padding-left: 35px;
  margin-left: auto;
  .th-main{
    display: flex;
    align-items: center;
    // margin-bottom: 23px;
    // margin-top: 23px;
  }
  .tl-main{
    display: flex;
    align-items: center;
  }
  .th-img{
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-right: 5px;
  }
  .th-desc{
    .th-name{
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #333333;
      letter-spacing: 0;
      // line-height: 14px;
      // margin-bottom: 12px;
      display: -webkit-box;
      -o-text-overflow: ellipsis;
      text-overflow: ellipsis;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
      // width: 66px;
      overflow:hidden;
      white-space:normal; 
      word-break:break-all;
      text-overflow:ellipsis;
      overflow: hidden;
      text-overflow:ellipsis;
    }
    .th-type{
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #999999;
      letter-spacing: 0;
      // line-height: 14px;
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
          display: flex;
          align-items: center;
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
        display: flex;
        align-items: center;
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
  .m-btn{
    float: right;
    margin-top: 30px;
    border-radius: 2px;
    width: 150px;
    height: 34px;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    letter-spacing: 0;
    line-height: 10px;
  }
  .myUp-btn{
    .m-btn;
    color: #FFFFFF;
    background: #4098FF;
    border: 1px solid #4098FF;
  }
  .myUp-btn-dis{
    .m-btn;
    color: #c5c8ce;
    background-color: #f7f7f7;
    border-color: #dcdee2;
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
.lazyplay-main{
  cursor: pointer;
  position: absolute;
  left: 0;
  width: 176px;
  height: 99px;
  background: rgba(51,51,51,0.50);
  .lazyplay{
    width: 42px;
    height: 42px;
    position: absolute;
    top: 30%;
    left: 35%;
  }
}
.my-mian-desc{
  margin-left: 30px;
  margin-right: 30px;
  padding-bottom: 10px;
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
.traindialog{
  /deep/ .el-dialog__header{
    border-bottom: 2px solid #dddddd;
    padding: 0;
    padding-top: 20px;
    padding-bottom: 10px;
    margin-left: 20px;
    margin-right: 20px;
  }
  /deep/ .el-dialog__headerbtn{
    font-size: 30px;
    top: 14px;
  }
  /deep/ .el-dialog__title{
    color: #333333;
  }
  /deep/ .el-dialog__body{
    padding-top: 5px;
  }
  /deep/.el-radio__label{
    font-size: 16px;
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
  cursor: pointer;
}
.el-textarea {
  width: 590px;
  height: 102px;
}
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
            margin-bottom: 15px;
        }
    }
    .mytext{
      .title{
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #333333;
        letter-spacing: 0;
        line-height: 16px;
        margin-top: 34px;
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
.tab:hover{
  color: #239EFF;
}
.spanactive{
  color: #239EFF !important;
}
.chapter{
  .chapter_single{
    display: flex;
    align-items: center;
    padding-top: 14px;
    padding-bottom: 15px;
    border-bottom: 1px solid #E7E7E7;
    cursor: pointer;
    img{
      width: 12px;
      margin-left: auto;
      margin-right: 20px;
    }
    p{
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      font-weight: 900;
    }
  }
  .section{
    background: #F9F9F9;
    // padding-top: 16px;
    // padding-bottom: 16px;
    .section_single{
      display: flex;
      align-items: center;
      // padding-bottom: 17px;
      padding-top: 9px;
      padding-bottom: 9px;
      cursor: pointer;
      .section_single_left{
        .section_single_left_single{
          display: flex;
          align-items: center;
          width: 44px;
        }
        img{
          margin-left: 13px;
          margin-right: 13px;
        }
      }
      .section_single_title{
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #333333;
        letter-spacing: 0;
      }
      .section_single_right{
        margin-left: auto;
        margin-right: 20px;
        .section_single_right_single{
          display: flex;
          align-items: center;
          img{
            margin-right: 5px;
          }
          p{
            font-family: PingFangSC-Regular;
            font-size: 14px;
            color: #333333;
            letter-spacing: 0;
          }
        }
      }
    }
  }
}
</style>
