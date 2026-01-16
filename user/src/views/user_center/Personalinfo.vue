<template>
  <el-row class="personal-info">
    <el-form :hide-required-asterisk="true" :rules="rules" ref="form" :model="form" label-width="120px" style="margin-top:30px">
      <div style="display:flex;position:relative;">
      <div style="position: absolute;top:0;" v-show="showbtn" @mouseout="showbtns(2)">
        <newupload style="align-items: unset;"  @uploadComplete="handleUploadComplete">
          <span slot="btn-name">替换头像</span>
        </newupload>
      </div>
        <img :src="form.imgUrl" @mouseover="showbtns(1)" class="personal-head-img">
        <div v-if="form.certify_state" style="margin-left:30px;margin-top:10px">
          <div style="display:flex">
            <p class="per-name">{{form.name}}</p>
            <img class="per-success-img" src="../../assets/issuccess.png" alt>
            <p class="per-certified">已认证</p>
          </div>
          <div class="per-id-type">
            <span>证件类型：</span>
            <span>身份证</span>
          </div>
          <div class="per-id-card">
            <span>证件号码：</span>
            <span>{{form.idCard}}</span>
          </div>
        </div>
        <div style="margin-left:30px;margin-top:10px"  v-else>
          <p class="per-phone">{{form.phonenumber}}</p>
          <el-button class="attestation" style="color: #46b3ff !important;" @click="showID($event)">实名认证</el-button>
        </div>
      </div>
      <el-form-item label="注册账号:">
        <p style="font-size:16px">{{form.phonenumber}}</p>
      </el-form-item>
      <el-form-item label="昵称：">
         <el-input class="item-form" @input="changeButton" v-model="form.nickname" placeholder="请输入昵称"></el-input>
      </el-form-item>
      <el-form-item v-if="geActiveDomain != 'z2yy'" label="登录密码:">
        <span style="font-size:16px">***************</span>
        <span @click="centerDialogVisible = true" class="per-modify-password">修改</span>
      </el-form-item>
      <el-form-item label="性别：">
        <el-radio-group @change="changeButton" v-model="form.sex">
          <el-radio :label="1">男</el-radio>
          <el-radio :label="0">女</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="生日：" class="birth">
        <el-select v-model="form.year" placeholder="请选择" @change="changeYear" class="per-birthday-select">
          <el-option v-for="(item, index) in years" :key="index" :label="item.label" :value="item.value"></el-option>
        </el-select>
        <el-select v-model="form.month" placeholder="请选择" @change="handleChangeMonth" @visible-change ="changeButton" class="per-birthday-select">
          <el-option v-for="(item, index) in months" :key="index" :disabled="disableMonth(item)" :label="item.label" :value="item.value"></el-option>
        </el-select>
        <el-select v-model="form.day" placeholder="请选择" @change="changeDay" class="per-birthday-select">
          <el-option v-for="(item, index) in days" :key="index" :disabled="disableDay(item)" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="邮箱：">
         <el-input class="item-form" @input="changeButton" v-model="form.email" placeholder="请输入邮箱"></el-input>
      </el-form-item>
       <el-form-item label="毕业院校：">
         <div class="item-form-select" @click="openModal('college_name', '毕业院校')">{{form.college_name ? form.college_name : '点击设置'}}</div>
      </el-form-item>
      <el-form-item label="当前单位：">
         <div class="item-form-select" @click="openModal('company_name', '当前单位')">{{form.company_name ? form.company_name : '点击设置'}}</div>
      </el-form-item>
      <el-form-item label="所在地区：">
        <el-cascader class="per-department" ref="getCheckedNodesRegion" :props="regionProps" v-model="form.region_id2" :options="regionList" @change="regionChange"></el-cascader>
      </el-form-item>
      <el-form-item label="科室:" >
        <el-cascader class="per-department" :show-all-levels="false" :props="departmentProps" v-model="form.Kclass2" :options="Kclass" @change="handleChange"></el-cascader>
      </el-form-item>
      <el-form-item label="职务：">
         <el-input class="item-form" @input="changeButton" v-model="form.company" placeholder="请输入职务"></el-input>
      </el-form-item>
      <el-form-item label="职称:" >
        <div style="display: flex">
           <el-select v-model="form.profession_id" placeholder="选择职称" @change="changeButton2" :style="selItemSty" class="per-selects">
            <el-option v-for="(item, index) in select1" :key="index" :label="item.title" :value="item.id"></el-option>
          </el-select>
          <div v-if="hasCertification" style="margin-left: 10px">&nbsp;&nbsp;&nbsp;是否具有实践能力执考（考官）经历
            <el-select v-model="form.is_have_certification" placeholder="请选择" @change="changeButton" class="per-certificate-select">
              <el-option v-for="(item, index) in select3" :key="index" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </div>
          <div v-if="form.profession_id == 999" style="margin-left: 10px">&nbsp;&nbsp;&nbsp;是否具有实践能力执考（考官）经历
            <el-select v-model="form.is_have_certification" placeholder="请选择" @change="changeButton" class="per-certificate-select">
              <el-option v-for="(item, index) in select3" :key="index" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </div>
        </div>
      </el-form-item>
      <el-form-item v-if="form.profession_id == 4" label="年级:" >
        <el-select v-model="form.Nclass" placeholder="选择年级" @change="changeButton" class="per-department">
          <el-option v-for="(item, index) in Nclass" :key="index" :label="item.name" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-else label="工作年限:" >
        <div style="display: flex">
          <el-input style="width: 160px;margin-right: 10px" class="item-form" @input="changeButton" v-model="form.seniority_id" placeholder="请输入工作年限"></el-input>
          <span>年</span>
        </div>
      </el-form-item>
        <!-- <div v-if="form.profession_id==1 || form.profession_id==2 || form.profession_id==3"  class="upload-cer">
          <upload uploadType="user-info" :btnTitle="editProfession ? '修改职称证书' : '上传职称证书'" :uploadConfig="uploadConfig" :maxFileCount="2" :maxFileSize="'300'" :btnname="0" @uploadComplete="uploadComplete" />
          <el-card v-if="profession_card" class="box-card cer-card">
            <img class="cer-img" :src="profession_card"/>
          </el-card>
        </div> -->
        <!-- <div v-if="form.profession_id==3&&form.is_have_certification == 1" class="upload-cer">
          <upload uploadType="user-info" :btnTitle="editSeniorit ? '修改合格证证书' : '上传合格证证书'" :uploadConfig="uploadConfig" :maxFileCount="2" :maxFileSize="'300'" :btnname="0" @uploadComplete="uploadComplete2" />
          <el-card v-if="seniority_card" class="box-card cer-card">
            <img class="cer-img" :src="seniority_card"/>
          </el-card>
        </div> -->
      <el-col :span="19" class="btns">
        <el-button v-if="cansave" type="primary" class="save-btn" @click="onSubmit">保存</el-button>
        <el-button v-else type="primary" style="background: #dddddd; cursor: no-drop;" class="save-btn" >保存</el-button>
      </el-col>
    </el-form>
    <el-dialog class="dia-pass" title="修改密码" :visible.sync="centerDialogVisible" width="480px" center>
      <el-form class="form-pass" v-model="passForm" label-width="100px">
        <el-form-item  label="手机号码：">
          <p style="font-size: 16px;" >{{form.phonenumber}}</p>
        </el-form-item>
        <el-form-item class="send-sms" label="验证码：">
          <el-input :maxlength="11" v-model="passForm.sms" placeholder="输入短信验证码"></el-input>
          <span v-if="sendmsa" @click="sendsms()">获取验证码</span>
          <span v-else style="color: #333333;">重新获取({{countdown}}s)</span>
        </el-form-item>
        <el-form-item label="新密码：">
          <el-input v-model="passForm.newpass" placeholder="输入新密码"></el-input>
        </el-form-item>
        <el-form-item label="确认密码：">
          <el-input v-model="passForm.oldpass" placeholder="重复输入新密码"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button class="change-pass" type="primary" @click="changePassword()">确认修改</el-button>
      </span>
    </el-dialog>
    <div class="showids"  v-if="idDialogVisible">
      <div class="showids_main">
        <div v-show="nexttype" class="showids_main_title">
          <p>实名认证</p>
          <img @click="closeVialabel()" src="../../assets/close.png" alt="">
        </div>
        <el-form v-show="nexttype" class="form-pass" v-model="idForm" label-width="100px">
          <el-form-item label="真实姓名：">
            <el-input v-model="idForm.realname" placeholder="输入真实姓名"></el-input>
          </el-form-item>
          <el-form-item label="身份证号：">
            <el-input v-model="idForm.idnumber" placeholder="输入身份证号"></el-input>
          </el-form-item>
        </el-form>
        <div class="ercode" v-show="!nexttype">
          <div class="ercode_top">
            <p>人脸识别</p>
            <img @click="closeVialabel()" src="../../assets/close2.png" alt="">
          </div>
          <div style="display:flex;margin-top:34px;margin-left:88px;margin-right:34px;">
            <canvas id="canvas"></canvas>
            <img class="phoneserch" src="../../assets/humantrue.png" alt="">
          </div>
          <p class="usephone">使用手机扫二维码进行人脸识别认证</p>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button v-if="nexttype" class="change-pass" type="primary" @click="userattestation(1)">下一步</el-button>
          <el-button v-else class="change-bank" type="primary" @click="userattestation(2)">返回修改</el-button>
        </span>
      </div>
    </div>
    <SerachModal @saveSelect="saveSelect" :types="selectType" :title="selectTitle"  ref="SetSerachModal"/>
  </el-row>
</template>
<script>
import UploadAvators from "../../components/newUpload";
import Upload from "../../components/Upload";
import { years, months } from "../../config/index";
import api from "../../api/config";
import { MessageBox } from "element-ui";
import axios from "axios";
import idBack from "../../assets/idcardback.png";
import QRCode from 'qrcode'
import upload from '../../components/Upload'
import SerachModal from '../../components/serach-modal'
import geDomain from '../../api/geDomain'

export default {
  data() {
    return {
      geActiveDomain: geDomain(),
      selectType: '',
      selectTitle: '',
      regionList: [],
      regionProps: {
        label: 'name',
        value: 'id',
      },
      departmentProps: {
        label: 'name',
        value: 'id',
        children: 'list'
      },
      selItemSty: 'width:160px;',
      // profession_card: '',
      // seniority_card: '',
      // editProfession: false,
      // editSeniorit: false,
      uploadConfig: {
        bucket: "jhyl-static-file",
        dir: "user_certificate",
        type: 1
      },
      select1: [],
      select3: [
        {id: 1, title: '是'},
        {id: 0, title: '否'}
      ],
      hasCertification: false,
      hasCertificationState: false,
      form: {
        region_id2: [],
        nickname: '',
        is_open_auth: null,
        is_have_certification: 2,
        profession_id: '',
        seniority_id: '',
        name: "",
        desc: "",
        sex: "",
        province: "",
        year: "",
        month: "",
        day: "",
        imgUrl: "",
        idCard: "",
        Kclass: 0,
        Kclass2: [],
        Nclass: "",
        idCardUrl: "",
        certify_state: "",
        phonenumber: "",
        email: "",
        job: "",
        company: "",
        company_id: null,
        company_name: '',
        college_id: null,
        college_name: '',
        region_name: '',
        region_id: null,
      },
      rules: {
        Kclass: [{ required: true, message: "请选择科室", trigger: "change" }],
        Nclass: [{ required: true, message: "请选择年级", trigger: "change" }],
        idCard: [{ required: true, message: "请输入身份证号", trigger: "blur" }]
      },
      years: years,
      months: months,
      days: [],
      idx: 0,
      Kclass: [],
      Nclass: [],
      showbtn: false,
      centerDialogVisible: false,
      passForm: {
        number: "",
        sms: "",
        newpass: "",
        oldpass: ""
      },
      sendmsa: true,
      countdown: 60,
      idDialogVisible:false,
      idForm:{
        realname:"",
        idnumber:""
      },
      nexttype:true,
      erurl:'../../assets/studyback.png',
      ids:"",
      cansave:false
    };
  },
  mounted() {
    this.queryUserInfo();
    this.queryNClassList();
    this.queryKClassList();
  },
  methods: {
    saveSelect({id, title}){
      if(this.selectType == 'company_name'){
        this.form.company_id = id
        this.form.company_name = title
      }else {
        this.form.college_id = id
        this.form.college_name = title
      }
    },
    openModal(type, title){
      this.selectTitle = title
      this.selectType = type
      this.$refs.SetSerachModal.dialogVisible = true
      this.changeButton()
    },
    regionChange(val){
      this.changeButton()
      this.form.region_id = val[2]
      this.form.region_id2 = val
      const {pathLabels} = this.$refs.getCheckedNodesRegion.getCheckedNodes()[0]
      if(pathLabels.length==3){
        this.form.region_name = pathLabels[0] + '/' + pathLabels[1] + '/' + pathLabels[2]
      }
    },
    handleChange(val){
      this.changeButton()
      this.form.Kclass = val[1]
      this.form.Kclass2 = val
    },
    changeDay(val){
      this.form.day = val
      this.changeButton()
    },
    changeYear(val){
      const y = new Date().getFullYear();
      if(val == y) {
        this.form.month = 1
        this.form.day = 1
      }
      this.changeButton()
    },
    disableMonth(t){
      const y = new Date().getFullYear();
      const m = new Date().getMonth() + 1;
      if(this.form.year == y) {
        return t.value <= m ? false : true
      }else return false
    },
    disableDay(t){
      const y = new Date().getFullYear();
      const m = new Date().getMonth() + 1;
      const d = new Date().getDate();
      if(this.form.year == y) {
        if(this.form.month == m) {
          return t.value <= d ? false : true
        }else return false
      }else return false
    },
    // uploadComplete(val) {
    //   this.cansave = true
    //   this.profession_card = val.url
    // },
    // uploadComplete2(val) {
    //   this.cansave = true
    //   this.seniority_card = val.url
    // },
    getSelect(url, filed){
       api.post(url, {token: getCookies("met_web_token")}).then(r => {
         if(r.data.res_code){
           this[filed] = r.data.data
         }
       })
    },
    changeButton2(val){
      if(val == 4) this.selItemSty = 'width:210px;'
      else this.selItemSty = 'width:160px;'
      this.cansave = true
      this.hasCertification = val < 4
      if(val < 4) this.hasCertificationState = val == 3
    },
    getData(){
      const URL = window.location.href
      if(URL.includes('?types=certify')){
        if(this.form.certify_state == 0&&this.form.is_open_auth == 1) { 
          this.idDialogVisible = true
        }
      }
      this.getSelect('components/getUserProfession', 'select1')
      this.getSelect('order/region/get_list', 'regionList')
    },
    verEmail(){
      let pat = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/
      if(this.form.email){
        if(pat.test(this.form.email)) return true
        else {
          this.$message('请输入正确的邮箱 !');
          return false
        }
      }else return true
    },
    // isCerPer(){
    //   let bool = false
    //   const  { profession_id, is_have_certification } = this.form
    //   if(profession_id == 1 || profession_id == 2) return bool = this.profession_card ? true : false
    //   else if(profession_id == 3) {
    //     if(is_have_certification === 1) bool = this.profession_card&&this.seniority_card ? true : false
    //     else bool = this.profession_card ? true : false
    //   }else bool = true
    //   return bool
    // },
    verRegionAndCompany(){
      if(this.form.company_name&&this.form.region_id) return true
      else{
        if(this.form.company_name&&!this.form.region_id){
          this.$message({ message: "请点击设置所在地区！", type: "warning" });
          return false
        }else if(!this.form.company_name&&this.form.region_id){
          this.$message({ message: "请点击设置当前单位！", type: "warning" });
        }else return true
      }
    },
    /**
     * 修改个人信息
     *
     * @function onSubmit
     */
    onSubmit() {
      if (this.form.Kclass) {
        if(this.verEmail()&&this.verRegionAndCompany()){
          // if(this.isCerPer()){
          api.post("user/modifyUser", {
              head_img_url: this.form.imgUrl,
              realname: this.form.name,
              description: this.form.desc,
              sex: this.form.sex,
              province_id: this.form.province,
              birthday:this.form.year + "-" + this.form.month + "-" + this.form.day,
              token: getCookies("met_web_token"),
              department_id: this.form.Kclass,
              grade_id: this.form.profession_id == 4 ? this.form.Nclass : null,
              is_have_certification: this.form.is_have_certification,
              profession_id: this.form.profession_id,
              seniority_id: this.form.profession_id == 4 ? null : this.form.seniority_id,
              // seniority_card: this.seniority_card,
              // profession_card: this.profession_card,
              email: this.form.email,
              job: this.form.job,
              company: this.form.company,
              nickname: this.form.nickname,
              region_id: this.form.region_id,
              region_name: this.form.region_name,
              company_id: this.form.company_id,
              company_name: this.form.company_name,
              college_id: this.form.college_id,
              college_name: this.form.college_name,
              // id_card_number: this.form.idCard,
              // id_card_front_img_url: this.form.idCardUrl,
              from: "web"
            })
            .then(res => {
              if (res.data.res_code == 1) {
                this.$message({
                  message: "修改成功！",
                  type: "success"
                });
                setCookies("head_img_url", this.form.imgUrl);
                this.cansave = false
              } else {
                this.$message({
                  message: "修改失败！",
                  type: "warning"
                });
              }
            });
          // }else  this.$message({ message: "请上传证书！", type: "warning" });
        }
      } else {
        this.$message({ message: "请填写必要信息！", type: "warning" });
      }
    },
    changeButton(){
      if(!this.cansave) this.cansave = true
    },
    /**
     * 获取用户信息
     *
     * @function {function name}
     */
    queryUserInfo() {
      api.post("user/getUsreDetail", {
          token: getCookies("met_web_token"),
          organization_id: +localStorage.getItem('MechanismIds'),
          from: "web"
        }).then(res => {
          if (res.data.res_code == -1 || res.data.res_code == -45 || res.data.res_code == -990) {
            window.location.href = "/login";
          } else {
            var m = res.data.data;
            setCookies('integrated',m.integrated)
            let add = ""
            if (m.id_card_number) {
              add += m.id_card_number.substr(0,1)
              add += "****************"
              add += m.id_card_number.substr(m.id_card_number.length-1,1)
            }
            var date = new Date(m.birthday);
            this.$nextTick(() => {
              this.form.is_open_auth = m.is_open_auth
              this.form.company = m.company;
              this.form.job = m.job;
              this.form.email = m.email;
              this.form.name = m.realname;
              this.form.desc = m.description;
              this.form.sex = m.sex;
              // this.profession_card = m.profession_card 
              // this.seniority_card = m.seniority_card  
              // this.editProfession = m.profession_card
              // this.editSeniorit = m.seniority_card
              this.form.year = date.getFullYear();
              this.form.month = date.getMonth() + 1;
              this.form.day = date.getDate();
              this.form.imgUrl = m.head_img_url || "//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529170335.png";
              this.form.Kclass = m.department_id
              this.form.Kclass2 = [m.department_parent_id, m.department_id]
              this.form.Nclass = m.grade_id;
              this.form.idCard = add
              this.form.idCardUrl = m.id_card_front_img_url;
              this.form.certify_state = m.certify_state;
              this.form.phonenumber = m.username;
              this.form.is_have_certification = m.is_have_certification
              this.form.profession_id = m.profession_id
              this.form.seniority_id = m.seniority_id
              this.form.nickname = m.nickname
              this.form.college_name = m.colleges_name
              this.form.college_id = m.college_id
              this.form.region_id = m.region_id
              this.form.company_name = m.company_name
              this.form.company_id = m.company_id
              this.hasCertification = m.profession_id < 4
              if(m.profession_id < 4) this.hasCertificationState = m.profession_id == 3
              if(m.region_id&&m.region_info){
                const { first_name, first_id, second_name, second_id, third_name, third_id } = m.region_info
                this.form.region_name = first_name +'/'+ second_name +'/'+ third_name
                this.form.region_id2 = [first_id, second_id, third_id]
              }
              this.getData()
              this.handleChangeMonth()
            })
          }
        })
    },
    queryKClassList() {
      api.post("/components/getDepts", { token: getCookies("met_web_token") }).then(res => {
        this.Kclass =  [{id: 0, name: '请选择'},...res.data.data];
      });
    },
    queryNClassList() {
      api.post("/user/grade_get_list", { token: getCookies("met_web_token") }).then(res => {
        this.Nclass = res.data.data;
      });
    },
    handleUploadComplete(v, param) {
      const isLt2M = param.size < 2048;
      if (!isLt2M) {
        this.$message.error("上传头像图片大小不能超过 2MB!");
      } else {
        this.form.imgUrl = param.url;
        setCookies("head_img_url", param.url);
        this.cansave = true
      }
    },
    handleUploadComplete2(v, param) {
      const isLt2M = param.size < 2048;
      if (!isLt2M) {
        this.$message.error("上传头像图片大小不能超过 2MB!");
      } else {
        this.form.idCardUrl = param.url;
      }
    },
    /**
     * 选择日期
     *
     * @function handleChangeMonth
     */
    handleChangeMonth(val) {
      const m = new Date().getMonth() + 1;
      if(val === m) this.form.day = 1
      if (this.form.year == "") {
        MessageBox.alert("请选择年份", "提示", { confirmButtonText: "确定" });
        return false;
      }
      var month = this.form.month,
        year = this.form.year,
        days,
        list = [];
      if (month == 2) {
        days = year % 4 == 0 ? 29 : 28;
        //月份为2时，判断年份是否为闰年，若为闰年，2月有29天，否则为28天
      } else if ( month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12 ) {
        //月份为：1,3,5,7,8,10,12 时，为大月.则天数为31；
        days = 31;
      } else {
        //其他月份，天数为：30.
        days = 30;
      }
      for (var i = 1; i <= days; i++) {
        list.push({
          value: i,
          label: i + "日"
        });
      }
      this.days = list;
      // this.cansave = true;
    },
    showbtns(n) {
      if (n == 1) {
        this.showbtn = true;
      } else {
        this.showbtn = false;
      }
    },
    sendsms() {
      if (this.form.phonenumber.length == 11) {
        this.sendmsa = false;
        api.post("/user/sendSms", {
            phone: this.form.phonenumber,
            type:3
          }).then(res => {
            if (res.data.res_code == 1) {
              this.$message({ message: "发送成功！", type: "success" });
              let clock = window.setInterval(() => {
                this.countdown--;
                if (this.countdown < 0) {
                  window.clearInterval(clock);
                  this.sendmsa = true; //这里重新开启
                  this.countdown = 60;
                }
              }, 1000);
            } else {
              this.$message({ message: "请输入正确的手机号！", type: "warning" });
              this.passForm.number = "";
              this.sendmsa = true;
            }
          });
      } else {
        this.$message({ message: "请输入11位手机号！", type: "warning" });
      }
    },
    changePassword() {
      if (this.form.phonenumber == "") {
        this.$message({ message: "请输入手机号！", type: "warning" });
      } else {
        if (this.passForm.sms == "") {
          this.$message({ message: "请输入验证码！", type: "warning" });
        } else {
          if (this.passForm.newpass == "") {
            this.$message({ message: "请输入新密码！", type: "warning" });
          } else {
            if (this.passForm.oldpass == "") {
              this.$message({ message: "请确认新密码！", type: "warning" });
            } else {
              if (this.passForm.newpass == this.passForm.oldpass) {
                if (this.passForm.newpass.length > 0) {
                  var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);
                  if (this.passForm.newpass.length < 6 || this.passForm.newpass.length > 19) {
                    this.$message({ message: "密码长度必须为6-19位", type: "warning" });
                    return false;
                  }
                  if (!reg2.test(this.passForm.newpass)) {
                    this.$message({ message: "密码中只能包含英文字母，数字，下划线", type: "warning" });
                    return false;
                  }
                } else {
                  this.$message({ message: "请输入密码！", type: "warning" });
                  return false;
                }
                this.centerDialogVisible = false
                api.post("/user/modifyPassword", {
                    token: getCookies("met_web_token"),
                    password: this.passForm.newpass,
                    sms_code: this.passForm.sms
                  }).then(res => {
                    if (res.data.res_code == 1) {
                      this.$message({ message: "修改成功！", type: "success" });
                      this.passForm.number = "",
                      this.passForm.sms = "",
                      this.passForm.newpass = "",
                      this.passForm.oldpass = ""
                    }else{
                      this.$message({ message: res.data.msg, type: "warning" });
                    }
                  });
              } else {
                this.$message({ message: "两次输入的密码不相同！", type: "warning" });
              }
            }
          }
        }
      }
    },
    showID(event){
      this.idDialogVisible = true
    },
    userattestation(ns){
      if (ns == 1) {
        if (this.idForm.realname == '') {
          this.$message({ message: "请输入真实姓名！", type: "warning" });
        }else{
          if (this.idForm.idnumber == '') {
            this.$message({ message: "请输入身份证号！", type: "warning" });
          }else{
            var reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/; 
            if(reg.test(this.idForm.idnumber) === false) { 
              alert("身份证输入不合法"); 
              return false; 
            }
            api.post('/user/getVerifyToken',{
              token: getCookies("met_web_token"),
              realname:this.idForm.realname,
              id_card_num:this.idForm.idnumber
            }).then(res => {
              if (res.data.res_code == 1) {
                this.nexttype = false
                this.useqrcode(res.data.data.cloudauthPageUrl)
                this.ids = setInterval(() => {
                  api.post('/user/getVerifyResult',{ token: getCookies("met_web_token") }).then(res => {
                    if(res.data.res_code == 1){
                      this.$message({ message: res.data.msg, type: "success" });
                      window.clearInterval(this.ids)
                      this.idDialogVisible = false
                      window.location.reload()
                    }else if(res.data.res_code == -112){
                      this.$message({ message: "认证失败！请检查信息是否填写正确！", type: "warning" });
                      window.clearInterval(this.ids)
                      this.idDialogVisible = false
                    }else console.log(res.data.msg);
                  })
                }, 2000);
              }else{
                this.$message({ message: res.data.msg, type: "warning" });
              }
            })
          }
        }
      }else{
        window.clearInterval(this.ids)
        this.nexttype = true
      }
    },
    closeVialabel(){
      window.clearInterval(this.ids)
      this.idDialogVisible = false
    },
    useqrcode(urls){
      var canvas = document.getElementById('canvas')
      QRCode.toCanvas(canvas, urls, function (error) {
        if (error) console.error(error)
      })
    }
  },
  components: {
    SerachModal,
    upload: Upload,
    newupload: UploadAvators,
    QRCode:QRCode
  }
};
</script>
<style lang="less" scoped>
.item-form-select{
  width: 470px;
  font-size: 14px;
  border-radius: 4px;
  border: 1px solid #DCDFE6;
  height: 40px;
  line-height: 40px;
  outline: 0;
  padding: 0 15px;
  color: #606266;
  cursor: pointer;
}
.personal-info {
  .per-selects{
    height:38px;
    background: #FFFFFF;
    box-shadow: inset 0 1px 4px 0 rgba(0,0,0,0.10);
    border-radius: 4px;
  }
  .item-form{
    width: 470px;
  }
  .per-department{
    .per-selects;
    width:470px;
  }
  .per-birthday-select{
    .per-selects;
    width: 150px;
  }
  .per-certificate-select{
    .per-selects;
    width: 60px;
  }
  .personal-head-img{
    width: 120px;
    height: 120px;
    border-radius: 50%;
    margin-bottom: 38px;
  }
  .per-name{
    font-family: PingFangSC-Medium;
    font-size: 18px;
    color: #141111;
    letter-spacing: 1px;
  }
  .per-success-img{
    width: 18px;
    height: 18px;
    margin-top: 3px;
    margin-left: 13px;
    margin-right: 5px;
  }
  .per-certified{
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #239BF9;
    letter-spacing: 0;
    line-height: 24px;
  }
  .per-id-type{
    margin-top:15px;
    margin-bottom:15px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #141111;
    letter-spacing: 0;
  }
  .per-id-card{
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #141111;
    letter-spacing: 0;
  }
  .per-phone{
    font-family: PingFangSC-Medium;
    font-size: 18px;
    color: #141111;
    letter-spacing: 1px;
  }
  .per-modify-password{
    font-size: 16px;
    color: #46B3FF;
    cursor: pointer;
    margin-left: 30px;
  }
  .upload-cer{
    display: flex;
    align-items: center;
    width: 470px;
    position: relative;
    margin-left: 120px;
    margin-top: 22px;
    .cer-card{
      position: relative;
      top: -10px;
      margin-left: 50px;
    }
    /deep/.cer-card .el-card__body{
      padding: 10px;
      height: 100px;
    }
    .cer-img{
      height: 80px;
      z-index: 9999;
      border-radius: 4px;
    }
  }
  /deep/.el-form-item__label {
    text-align: left;
    font-size: 16px !important;
    color: #141111;
    letter-spacing: 0.89px;
  }
  .birth {
    .el-select {
      width: 130px;
      margin-right: 4px;
    }
  }
  input,
  textarea {
    background: #fbfbfb;
    border: 1px solid #e5e5e5;
    box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    &::-webkit-input-placeholder {
      /* WebKit browsers */
      color: rgba(20, 17, 17, 0.5);
    }
    &:-moz-placeholder {
      /* Mozilla Firefox 4 to 18 */
      color: rgba(20, 17, 17, 0.5);
    }
    &::-moz-placeholder {
      /* Mozilla Firefox 19+ */
      color: rgba(20, 17, 17, 0.5);
    }
    &:-ms-input-placeholder {
      /* Internet Explorer 10+ */
      color: rgba(20, 17, 17, 0.5);
    }
  }
  .is-checked {
    /deep/ .el-radio__inner {
      background: #3daaff;
      border: 1px solid #3daaff;
    }
    /deep/ .el-radio__label {
      color: #3daaff;
    }
  }
  .btns {
    padding-top: 86px;
    text-align: center;
    .save-btn {
      width: 180px;
      height: 50px;
      background: #3daaff;
      border-radius: 2px;
      border: 0;
      font-family: PingFangSC-Medium;
      font-size: 20px;
      color: #ffffff;
      letter-spacing: 1.25px;
      text-align: center;
      margin: 0 auto;
    }
  }
  .user-header {
    width: 120px;
    height: 120px;
    text-align: left;
    img {
      width: 100%;
      vertical-align: top;
    }
  }
  /deep/ .el-upload-dragger {
    width: 490px;
    height: 210px;
  }
  /deep/ .el-upload-dragger .el-icon-upload {
    margin-top: 60px;
  }
}
.change-pass {
    width: 180px;
    height: 38px;
    background: #3daaff;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Medium;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 1.25px;
    text-align: center;
    margin: 0 auto;
    display: block;
    margin-top: 40px;
    line-height: 14px;
  }
.change-bank{
     width: 180px;
    height: 38px;
    background: #3daaff;
    border-radius: 4px;
    border-radius: 4px;
    font-family: PingFangSC-Medium;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 1.25px;
    text-align: center;
    margin: 0 auto;
    display: block;
    margin-top: 40px;
    line-height: 14px;
  }
/deep/.el-dialog__header {
  border-bottom: 1px solid #dddddd;
}
/deep/.el-dialog__body {
  padding-bottom: 0;
}
.form-pass {
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 30px;
  /deep/.el-form-item__content {
    input {
      background: #ffffff;
      border: 1px solid #dddddd;
      box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
      border-radius: 4px;
      border-radius: 4px;
    }
  }
  .send-sms {
    span {
      position: absolute;
      right: 10px;
      top: 0;
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #3daaff;
      letter-spacing: 0;
      cursor: pointer;
    }
    input {
      width: 100%;
    }
  }
}
/deep/ .el-dialog__close {
  font-size: 20px;
}
.ercode{
 .ercode_top{
   display: flex;
   height: 55px;
   border-bottom: 1px solid #dddddd;
   p{
     font-family: PingFangSC-Medium;
    font-size: 18px;
    color: #333333;
    letter-spacing: 1px;
    text-align: center;
    display: block;
    margin: 0 auto;
    margin-top: 15px;
   }
   img{
     position: absolute;
     top: 15px;
     right: 15px;
     width: 18px;
     height: 18px;
     cursor: pointer;
   }
 }
 .phoneserch{
   width: 160px;
   height: 147px;
   margin-top: 20px;
 }
  img{
    width: 180px;
    height: 180px;
    display: block;
  }
  p{
    text-align: center;
    margin-top: 16px;
    margin-bottom: 30px;
  }
  .usephone{
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #8A8A8A;
    letter-spacing: 1px;
    text-align: center;
  }
}
.showids{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(51,51,51,0.50);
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
  }
}
</style>
<style >
.el-radio__input.is-checked + .el-radio__label {
  color: #000;
}
.user-idcard {
  width: 409px;
  height: 210px;
}
.attestation {
  width: 100px;
  height: 38px;
  border: 1px solid #46b3ff !important;
  background: #ffffff !important;
  border-radius: 2px;
  border-radius: 2px;
  font-family: PingFangSC-Medium;
  font-size: 14px;
  color: #46b3ff !important;
  letter-spacing: 0;
  text-align: center;
  margin-top: 15px !important;
  line-height: 11px;
  cursor: pointer;
}
#canvas{
  display: block;
  width: 180px !important;
  height: 180px !important;
}
</style>
