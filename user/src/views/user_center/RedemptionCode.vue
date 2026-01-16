<template>
  <el-row class="redemption-code">
    <el-dialog center title="重要提示" :visible.sync="showMsg" width="40%" :before-close="msgClose">
      <el-dialog width="60%" center title="培训须知" :visible.sync="innerVisible" append-to-body>
        <div style="margin: 0 10px;">
          <div v-html="enrollAgreement"></div>
        </div>
      </el-dialog>
      <div v-if="enrollConditionState === 1">
        <p class="eneoll-title">*报名条件</p>
        <div style="margin: 0 10px;">
          <div v-html="enrollCondition"></div>
        </div>
      </div>
      <p class="eneoll-title" style="font-size: 18px;margin-top: 10px">*培训须知</p>
      <div style="padding: 10px 0">
        <el-checkbox v-model="isChecked1">
          本课程需签订培训须知：
          <el-button @click="openModal" style="margin-left: 5px" type="text">查看协议</el-button>
        </el-checkbox>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button style="height: 35px;width: 100px;padding: 0;" type="primary" @click="cancal">取消</el-button>
        <el-button class="continue-exchange" type="primary" @click="continueExchange">继续兑换</el-button>
      </div>
    </el-dialog>
    <el-header class="exchange-products">兑换产品</el-header>
    <el-form :model="numberValidateForm" ref="numberValidateForm" class="redemp" :inline="true">
      <el-form-item label prop="code" :rules="[{ required: true, message: '兑换码不能为空'}]">
        <el-input v-model="numberValidateForm.code" auto-complete="off" placeholder="请输入兑换码"></el-input>
        <el-button class="sub-btn" type="primary" @click="isCheckedFinsh">确定</el-button>
      </el-form-item>
    </el-form>
    <el-row name="message" v-if="iscode == true">
      <span class="tab" slot="label">兑换记录</span>
      <el-table :data="tableData" style="margin-top:10px;">
        <el-table-column prop="code" label="兑换码" width="180"></el-table-column>
        <el-table-column prop="title" label="兑换产品"></el-table-column>
        <el-table-column prop="use_time" label="兑换时间" width="180"></el-table-column>
      </el-table>
    </el-row>
    <el-row v-else class="no-exchange">
      <img src alt /> 暂无兑换记录
    </el-row>
  </el-row>
</template>
<script>
import api from "../../api/config";
import { MessageBox } from "element-ui";
export default {
  data() {
    return {
      is_open_auth: null,
      is_certify: 0,
      is_perfect: 0,
      msgTitle: "",
      innerVisible: false,
      showMsg: false,
      isChecked1: false,
      enrollAgreement: "",
      enrollCondition: "",
      enrollConditionState: "",
      isPerfect: false,
      numberValidateForm: { code: "" },
      isShowSelMessage: true,
      iscode: false,
      tableData: []
    };
  },
  methods: {
    openModal() {
      this.innerVisible = true;
    },
    continueExchange() {
      if (this.isChecked1) {
        this.showMsg = false;
        this.isChecked1 = false;
        this.submitForm("numberValidateForm");
      } else this.$message("请查看并勾选培训须知！");
    },
    cancal() {
      this.showMsg = false;
      this.isChecked1 = false;
    },
    toPersonal() {
      const tit1 = "是否需要跳转到个人中心，进行实名认证或完善个人资料";
      const tit2 = "是否需要跳转到个人中心，进行实名认证";
      const tit3 = "是否需要跳转到个人中心，完善个人资料";
      let msgTitles = null
      if(this.is_open_auth === 0&&this.is_perfect == 0){
          msgTitles = tit3
      }else{
          msgTitles = this.is_certify === 0 && this.is_perfect === 0 ? tit1 : this.is_certify === 0 && this.is_perfect == 1 ? tit2 : tit3;
      }
      const h = this.$createElement;
      const msgss = this.msgTitle + "；" + msgTitles + " ？";
      this.$msgbox({
        title: "提示",
        message: h("p", { style: "font-size: 16px;" }, msgss),
        showCancelButton: true,
        cancelButtonClass: "msg-btn-sty",
        confirmButtonClass: "msg-btn-sty",
        type: "warning"
      }).then(() => {
        if (this.is_certify === 0 && this.is_perfect == 1&&this.is_open_auth === 1) {
          this.$router.push({
            name: "personal-info",
            query: { types: "certify" }
          });
        } else this.$router.push({ name: "personal-info" });
      });
    },
    checkUserInfo() {
      api
        .post("user/checkUserInfo", { token: getCookies("met_web_token"), organization_id: +localStorage.getItem('MechanismIds') })
        .then(r => {
          if (r.data.res_code == 1) this.isPerfect = true;
          else {
            const { is_certify, is_perfect, is_open_auth } = r.data.data;
            this.is_certify = is_certify;
            this.is_perfect = is_perfect;
            const tit1 = "您还未进行实名认证且未完善个人资料，请完善后再进行兑换";
            const tit2 = "您还未进行实名认证，请通过后再进行兑换";
            const tit3 = "您还未完善个人资料，请完善后再进行兑换";
            this.is_open_auth = is_open_auth
            if(is_open_auth === 0&&is_perfect == 0) this.msgTitle = tit3
            else{
              this.msgTitle = is_certify === 0 && is_perfect === 0 ? tit1 : is_certify === 0 && is_perfect == 1 ? tit2 : tit3;
            }
            this.isPerfect = false;
          }
        });
    },
    msgClose() {
      this.showMsg = false;
    },
    isCheckedFinsh() {
      // if (this.isPerfect) {
          api.post("code/getProductByCode", {
            token: getCookies("met_web_token"),
            code: this.numberValidateForm.code
          })
          .then(r => {
            if (r.data.res_code == 1) {
              const { product_list, code_list } = r.data.data;
              if (code_list.length > 0) {
                if (code_list[0].type === 1 || code_list[0].type === 2)
                  this.submitForm("numberValidateForm");
                if (code_list[0].type === 0) {
                  if (product_list.length > 0) {
                    this.showMsg = true;
                    this.enrollAgreement = product_list[0].enroll_agreement;
                    this.enrollCondition = product_list[0].enroll_condition;
                    this.enrollConditionState =
                      product_list[0].enroll_condition_state;
                  } else Toast("兑换码不存在！");
                }
              }
            }
          });
      // } else this.toPersonal();
    },
    /**
     * 兑换码功能
     *
     * @function submitForm
     * @param  {object} formName {numberValidateForm:{code:""}}
     */
    submitForm(formName, fromtype) {
      //获取ref绑定的dom节点
      if (fromtype) {
        api.post("code/convertProduct", {
            code: fromtype,
            token: getCookies("met_web_token")
          })
          .then(res => {
            if (res.data.res_code == 1) {
              MessageBox.alert("兑换成功", "提示", {
                confirmButtonText: "确定",
                callback: action => {
                  this.getCodeDetial();
                }
              });
              setCookies("have_product", true);
            } else {
              MessageBox.alert(res.data.msg, "提示", { confirmButtonText: "确定" });
            }
          });
      } else {
        this.$refs[formName].validate(valid => {
          if (valid) {
            api.post("code/convertProduct", {
                code: this.numberValidateForm.code,
                token: getCookies("met_web_token")
              })
              .then(res => {
                if (res.data.res_code == 1) {
                  MessageBox.alert("兑换成功", "提示", {
                    confirmButtonText: "确定",
                    callback: action => {
                      this.getCodeDetial();
                    }
                  });
                  setCookies("have_product", true);
                } else {
                  MessageBox.alert(res.data.msg, "提示", { confirmButtonText: "确定" });
                }
              });
          }
        });
      }
    },
    /**
     * 重置兑换码（未完成）
     *
     * @function resetForm
     * @param  {object} formName
     */
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    getCodeDetial() {
      api.post("code/getConvertList", {
          token: getCookies("met_web_token"),
          organization_id: +localStorage.getItem('MechanismIds')
        })
        .then(res => {
          if (res.data.data.length == 0) {
            this.iscode = false;
          } else {
            this.iscode = true;
            this.tableData = res.data.data;
          }
        });
    }
  },
  mounted() {
    this.getCodeDetial();
    // this.checkUserInfo();
  }
};
</script>
<style>
.msg-btn-sty > span {
  font-size: 16px !important;
}
</style>
<style lang="less" scoped>
.no-exchange {
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #999999;
  letter-spacing: 0;
  text-align: center;
}
.continue-exchange{
  height: 35px;
  width: 100px;
  padding: 0;
  margin-left: 100px;
}
.exchange-products {
  text-align: center;
  margin-bottom: 60px;
  font-family: PingFangSC-Regular;
  font-size: 36px;
  color: #141111;
  letter-spacing: 1.5px;
  text-align: center;
}
/deep/ .el-message-box__btns {
  background-color: red !important;
}
/deep/ .el-dialog__wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
/deep/ .el-dialog {
  margin-top: 0 !important;
}
.eneoll-title {
  font-size: 18px;
  font-family: PingFangSC-Medium;
  margin-bottom: 10px;
  color: #333;
}
.redemption-code {
  input {
    height: 50px;
    border: 1px solid #e5e5e5;
    box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
    border-radius: 2px;
    font-size: 14px;
    color: rgba(20, 17, 17, 0.5);
    letter-spacing: 0.78px;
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
  .redemp {
    text-align: center;
    margin: 0 auto;
  }
  /deep/ .el-form-item__content {
    margin-bottom: 60px;
    .el-input {
      width: 450px;
      height: 50px;
      background: #ffffff;
      border: 1px solid #d5d5d5;
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #999999;
      letter-spacing: 1px;
      text-align: left;
    }
  }
  /deep/ .el-input__inner {
    height: 50px !important;
    border-radius: 0px !important;
  }
  .sub-btn {
    background: #3daaff;
    // border-radius: 2px;
    width: 100px;
    height: 52px;
    border: none;
    font-family: PingFangSC-Regular;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 1px;
    text-align: center;
  }
  /deep/ .el-button {
    border-radius: 0px !important;
  }
}
.message {
  // tabs
  /deep/.el-tabs__header {
    padding-top: 18px;
    margin: 0px !important;
  }
  .el-tabs__item {
    height: auto;
    line-height: 0px;
    margin-bottom: 20px;
  }
  .el-tabs__content {
    overflow: visible;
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
  } // notifications
  .notification {
    cursor: pointer;
    display: flex;
    flex-direction: column;
    border-bottom-width: 2px;
    border-bottom-color: #e5e5e5;
    border-bottom-style: solid;
    padding-top: 50px;
    padding-bottom: 24px;
    .date {
      margin-top: 10px;
      font-size: 14px;
      line-height: 16px;
      color: #757575;
      align-self: flex-end;
    }
    .markRead {
      margin-top: 5px;
      align-self: flex-end;
    }
  } // contact
  .contactPanel {
    position: fixed;
    top: 490px;
    z-index: 999;
    right: 0px;
    background-color: #f6f6f6;
    .contact {
      cursor: pointer;
      width: 100%;
      padding-top: 20px;
      display: flex;
      align-items: center;
      flex-direction: column;
      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 26.67px;
        border-width: 2px;
        border-style: solid;
        border-color: #ffffff;
        margin-bottom: 5px;
        // margin: {
        //   left: 8px;
        //   right: 8px;
        // }
        margin-left: 8px;
        margin-right: 8px;
      }
      .name {
        font-size: 14px;
        line-height: 20px;
        color: #141111;
        padding-bottom: 20px;
        // margin: {
        //   left: 8px;
        //   right: 8px;
        // }
        margin-left: 8px;
        margin-right: 8px;
      }
    }
    .splitLine {
      height: 2px;
      width: 100%;
      background-color: #cccccc;
    }
  }
  .messageContainer {
    height: 505px;
    overflow: auto;
  } // messages
  .message {
    display: flex;
    flex-direction: column;
    padding-top: 50px;
    .date {
      align-self: center;
      font-size: 14px;
      line-height: 16px;
      color: #999999;
    }
    .contentContainer {
      padding-top: 30px;
      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 26.67px;
      }
      .user {
        margin-left: 20px;
        font-size: 16px;
        line-height: 22px;
        color: #63758f;
        letter-spacing: 1px;
      }
      .content {
        max-width: 625px;
        margin-right: 20px;
        font-size: 16px;
        line-height: 22px;
        color: #000000;
        letter-spacing: 1px;
      }
      .time {
        font-size: 14px;
        line-height: 16px;
        color: #999999;
        margin-right: 30px;
      }
    }
  }
  .sendBox {
    margin-top: 50px;
    margin-bottom: 2rem;
    font-size: 16px;
    .el-input__inner {
      height: 42px;
    }
    .el-input__inner:focus {
      border-color: #63758f;
    }
    .el-input-group__append {
      border: 0px;
      height: 42px;
      width: 100px;
      background-color: #63758f;
      font-size: 16px;
      line-height: 22px;
      letter-spacing: 2px;
      color: #ffffff;
    }
    .el-button {
      height: 42px;
      width: 100px;
      margin: auto;
    }
  }
}
/deep/ .el-table th {
  text-align: center;
}
/deep/ .el-table--enable-row-transition .el-table__body td {
  text-align: center;
}
/deep/ .el-table thead {
  background: #fafafa;
  border: 1px solid #e5e5e5;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #333333;
  letter-spacing: 1px;
}
/deep/ .el-table__header-wrapper {
  background: #fafafa;
  border: 1px solid #e5e5e5;
  width: auto !important;
}
</style>