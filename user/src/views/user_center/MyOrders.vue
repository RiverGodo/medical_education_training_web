<template>
  <el-tabs class="message tab-order" v-model="selectedTab">
    <el-tab-pane name="notification">
      <span style="color:#239eff;" class="tab" slot="label">培训订单</span>
      <empty-msg v-if="isnoData">
        <p>暂无订单</p>
      </empty-msg>
      <el-row v-for="(item, index) in dataForm" :key="index" class="order-items">
        <el-col :span="7" class="order-item-col">
          <img width="100%" height="100%" :src="item.img" alt />
        </el-col>
        <el-col :span="18" style="padding-left:50px">
          <el-row>
            <el-col :span="20" class="order-item-title">{{item.title}}</el-col>
            <el-col :span="4" class="order-item-success">
              <img src="../../assets/isselect.png" alt style="vertical-align: text-top;" /> 报名成功
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12" class="order-item-amount">
              支付价格：
              <p class="order-item-pay">￥{{item.pay_amount}}</p>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6" class="order-item-img">
              <img style="margin-right:10px" src="../../assets/house.png" alt />
              <p class="order-organization-name">{{item.organization_name}}</p>
            </el-col>
            <el-col :span="12" class="order-item-img">
              <img src="../../assets/time.png" alt class="order-pay-time"/>
              <p>支付时间{{item.create_time}}</p>
            </el-col>
            <el-col :span="6" class="order-item-col2">
              <p @click="handleGode(item.product_id)" class="order-details">详情</p>
              <p v-if="item.invoice_id == null" @click="openbill(item.pay_amount,item.id)" class="todail">申请开票</p>
              <p v-else @click="openbilldsc(item.pay_amount,item.id)" style="color:#333333" class="todail">发票详情</p>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </el-tab-pane>
    <el-dialog class="dia-pass" title="填写发票信息" :visible.sync="idDialogVisible" width="616px" center>
      <div class="dial_mian">
        <div class="dial_text">
          <p class="dial_text_title">请选择发票类型</p>
          <div style="display:flex">
            <el-radio-group style="display:flex" v-model="order.dealtype">
              <div class="borderbox box1">
                <el-radio :label="0">电子发票</el-radio>
              </div>
              <div class="borderbox box2">
                <el-radio :label="1">纸质发票</el-radio>
              </div>
            </el-radio-group>
          </div>
          <p class="dial_text_desc">尊敬的用户您好，发票预计30天内开具，开具纸质发票需自行承担运费，运费采用快递到付形式（收费标准：全国统一运费10元）</p>
        </div>
        <div class="dial_type">
          <p>发票详情</p>
          <el-form :model="form" ref="form" label-width="150px">
            <el-form-item label="发票类型">
              <el-radio-group v-model="order.radio">
                <el-radio :label="0">个人</el-radio>
                <el-radio :label="1">公司</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-show="order.radio == 0" label="发票抬头">个人</el-form-item>
            <el-form-item v-show="order.radio == 1" label="发票抬头">
              <el-input v-model="order.title" placeholder="请填写发票抬头"></el-input>
            </el-form-item>
            <el-form-item v-show="order.radio == 1" label="纳税人识别号">
              <el-input v-model="order.taxpayer_number" placeholder="请填写纳税人识别号"></el-input>
            </el-form-item>
            <el-form-item label="发票金额">
              <span style="color: #F01010;">{{this.pay}}</span> 元
            </el-form-item>
          </el-form>
        </div>
        <div class="dial_type">
          <p>接收方式</p>
          <el-form v-show="order.dealtype == 1" :model="form" ref="form" label-width="120px">
            <el-form-item label="收件人">
              <el-input v-model="order.consignee" placeholder="请填写收件人"></el-input>
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="order.phone" placeholder="请填写联系电话"></el-input>
            </el-form-item>
            <el-form-item label="所在地区">
              <el-cascader expand-trigger="hover" :options="options" :props="optionProps" v-model="order.selectedOptions2" @change="handleChange"></el-cascader>
            </el-form-item>
            <el-form-item label="详细地址">
              <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}" placeholder="请填写详细地址" v-model="order.address_detail"></el-input>
            </el-form-item>
          </el-form>
          <el-form v-show="order.dealtype == 0" :model="form" ref="form" label-width="120px">
            <el-form-item label="电子邮件">
              <el-input v-model="order.email" placeholder="请填写电子邮件"></el-input>
            </el-form-item>
          </el-form>
        </div>
        <el-button @click="openOrder()" class="dial_btn" type="primary">提交</el-button>
      </div>
    </el-dialog>
    <!--发票详情-->
    <el-dialog class="dia-pass" title="发票详情" :visible.sync="idDialogVisibledsc" width="616px" center>
      <div class="dial_mian">
        <div class="dial_text">
          <p v-if="isorder.prop == 0" class="dial_text_title">发票类型：电子发票</p>
          <p v-else class="dial_text_title">发票类型：纸质发票</p>
          <p style="padding-top:0" class="dial_text_desc">尊敬的用户您好，发票预计30天内开具，开具纸质发票需自行承担运费，运费采用快递到付形式（收费标准：全国统一运费10元）</p>
        </div>
        <div class="dial_type">
          <p>发票详情</p>
          <el-form :model="form" ref="form" label-width="150px">
            <el-form-item v-if="isorder.type == 0" label="发票类型">个人</el-form-item>
            <el-form-item v-else label="发票类型">公司</el-form-item>
            <el-form-item label="发票抬头">{{isorder.title}}</el-form-item>
            <el-form-item v-show="isorder.type == 1" label="纳税人识别号">{{isorder.taxpayer_number}}</el-form-item>
            <el-form-item label="发票金额">
              <span style="color: #F01010;">{{this.pay}}</span> 元
            </el-form-item>
          </el-form>
        </div>
        <div class="dial_type">
          <p>接收方式</p>
          <el-form v-show="isorder.prop == 1" :model="form" ref="form" label-width="120px">
            <el-form-item label="收件人">{{isorder.consignee}}</el-form-item>
            <el-form-item label="联系电话">{{isorder.phone}}</el-form-item>
            <el-form-item label="所在地区">{{site}}</el-form-item>
            <el-form-item label="详细地址">{{isorder.address_detail}}</el-form-item>
          </el-form>
          <el-form v-show="isorder.prop == 0" :model="form" ref="form" label-width="120px">
            <el-form-item label="电子邮件">{{isorder.email}}</el-form-item>
          </el-form>
        </div>
      </div>
    </el-dialog>
    <!--发票确认 -->
    <el-dialog class="dia-pass" title="发票详情" :visible.sync="idDialogVisiblesure" width="616px" center>
      <div class="dial_mian">
        <div class="dial_text">
          <p v-if="order.dealtype == 0" class="dial_text_title">发票类型：电子发票</p>
          <p v-else class="dial_text_title">发票类型：纸质发票</p>
          <p style="padding-top:0" class="dial_text_desc">尊敬的用户您好，发票预计30天内开具，开具纸质发票需自行承担运费，运费采用快递到付形式（收费标准：全国统一运费10元）</p>
        </div>
        <div class="dial_type">
          <p>发票详情</p>
          <el-form :model="form" ref="form" label-width="150px">
            <el-form-item v-if="order.radio == 0" label="发票类型">个人</el-form-item>
            <el-form-item v-else label="发票类型">公司</el-form-item>
            <el-form-item label="发票抬头">{{order.title?order.title:"个人"}}</el-form-item>
            <el-form-item v-show="order.radio == 1" label="纳税人识别号">{{order.taxpayer_number}}</el-form-item>
            <el-form-item label="发票金额">
              <span style="color: #F01010;">{{this.pay}}</span> 元
            </el-form-item>
          </el-form>
        </div>
        <div class="dial_type">
          <p>接收方式</p>
          <el-form v-show="order.dealtype == 1" :model="form" ref="form" label-width="120px">
            <el-form-item label="收件人">{{order.consignee}}</el-form-item>
            <el-form-item label="联系电话">{{order.phone}}</el-form-item>
            <el-form-item label="所在地区">{{site}}</el-form-item>
            <el-form-item label="详细地址">{{order.address_detail}}</el-form-item>
          </el-form>
          <el-form v-show="order.dealtype == 0" :model="form" ref="form" label-width="120px">
            <el-form-item label="电子邮件">{{order.email}}</el-form-item>
          </el-form>
        </div>
      </div>
      <div class="deal_button">
        <button class="btn1" @click="idDialogVisiblesure = false">取消</button>
        <button @click="openOrdersure()" class="btn2">确定</button>
      </div>
    </el-dialog>
  </el-tabs>
</template>
<script>
import api from "../../api/config";
import EmptyTemplate from "../../components/EmptyTemplate";
import { sendOrder, getCity, getOrderDetail } from "../../api/order";
export default {
  data() {
    return {
      selectedTab: "notification",
      dataForm: [],
      isnoData: true,
      idDialogVisible: false,
      idDialogVisibledsc: false,
      idDialogVisiblesure: false,
      form: { resource: "" },
      pay: "",
      optionProps: {
        value: "id",
        label: "name",
        children: "children"
      },
      options: [],
      order: {
        title: "",
        taxpayer_number: "",
        consignee: "",
        phone: "",
        address_detail: "",
        radio: 0,
        dealtype: 0,
        orderid: 0,
        email: "",
        selectedOptions2: []
      },
      isorder: {},
      site: ""
    };
  },
  methods: {
    getDataDetial() {
      let d = { 
        token: getCookies("met_web_token"), 
        user_id: parseInt(getCookies("user_id")), 
        organization_id: +localStorage.getItem('MechanismIds')
      }
      api.post("order/getOrderList", d).then(res => {
          if (res.data.res_code == 1 && res.data.data.length > 0) {
            this.dataForm = res.data.data;
            this.isnoData = false;
          } else {
            this.isnoData = true;
          }
        });
    },
    handleGode(id) {
      window.location.href = "/onlineclass?product_id=" + id;
    },
    openbill(pay, id) {
      this.idDialogVisible = true;
      this.pay = pay;
      this.order.orderid = id;
      getCity().then(res => {
        this.options = res.data.data;
      });
    },
    openbilldsc(pay, id) {
      this.idDialogVisibledsc = true;
      this.pay = pay;
      getOrderDetail(id).then(res => {
        this.isorder = res.data.data[0];
      });
    },
    handleChange(value) {
      let local = "";
      this.options.forEach(item => {
        if (item.id == value[0]) {
          local = item.name;
          item.children.forEach(item1 => {
            if (item1.id == value[1]) {
              local = local + "/" + item1.name;
              item1.children.forEach(item2 => {
                if (item2.id == value[2]) {
                  local = local + "/" + item2.name;
                  this.site = local;
                }
              });
            }
          });
        }
      });
    },
    openOrder() {
      this.idDialogVisiblesure = true;
    },
    openOrdersure() {
      sendOrder(this.order).then(res => {
        if (res.data.res_code == 1) {
          this.idDialogVisible = false;
          this.idDialogVisiblesure = false;
          this.getDataDetial();
        }
      });
    }
  },
  mounted() {
    this.getDataDetial();
  },
  components: {
    "empty-msg": EmptyTemplate
  }
};
</script>
<style lang="less">
.tab-order{
  margin-top: 0;
  padding-top: 0;
  .order-items{
    padding:20px 0;
    border-bottom: 1px solid #dddddd;
    display: flex;
  }
  .order-item-col{
    width: 224px;
    height: 126px;
  }
  .order-item-col2{
    text-align:right;
    display:flex;
  }
  .order-item-title{
    font-family: PingFangSC-Regular;
    font-size: 24px;
    color: #333333;
    letter-spacing: 0;
    line-height: 24px;
  }
  .all-items{
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #8A8A8A;
    letter-spacing: 1px;
    line-height: 24px;
  }
  .order-item-success{
    .all-items;
    text-align: right;
    white-space: nowrap;
  }
  .order-item-amount{
    padding-top:21px;
    padding-bottom:33px;
    display:flex;
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #333333;
    letter-spacing: 0;
    line-height: 24px;
  }
  .order-item-pay{
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #F54802;
    letter-spacing: 0;
    line-height: 24px;
  }
  .order-item-img{
    .all-items;
    display:flex;
    align-items:center;
  }
  .order-organization-name{
    display: -webkit-box;
    -o-text-overflow: ellipsis;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    white-space: normal;
    word-break: break-all;
    text-overflow: ellipsis;
  }
  .order-pay-time{
    vertical-align: middle;
    margin-right:10px;
  }
  .order-details{
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #3DAAFF;
    letter-spacing: 1px;
    line-height: 24px;
    text-decoration-line: underline;
    cursor:pointer;
    white-space: nowrap;
  }
}
.deal_button {
  text-align: center;
  margin-top: 20px;
  button {
    width: 140px;
    height: 40px;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
  }
  .btn1 {
    color: #239eff;
    background: #ffffff;
    border: 1px solid #239eff;
    margin-right: 10px;
  }
  .btn2 {
    color: #ffffff;
    background: #239eff;
    border: 1px solid #239eff;
    margin-left: 10px;
  }
}
.message {
  /deep/ .el-cascader {
    width: 100%;
  }
  .dial_btn {
    width: 140px;
    height: 40px;
    margin: 0 auto;
    display: block;
    margin-top: 30px;
  }
  /deep/ .el-dialog {
    border-radius: 5px;
  }
  /deep/ .el-form-item__content {
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #333333;
    letter-spacing: 1.29px;
  }
  /deep/ .el-dialog__body {
    padding-left: 58px;
    padding-right: 58px;
  }
  /deep/ .el-form-item__label {
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #666666;
    letter-spacing: 1.29px;
    text-align: left;
    padding-right: 33px;
  }
  /deep/ .el-radio__label {
    font-family: PingFangSC-Regular;
    font-size: 18px;
    color: #333333;
    letter-spacing: 1.29px;
  }
  .dial_mian {
    .dial_type {
      border-bottom: 1px solid #dddddd;
      p {
        font-family: PingFangSC-Regular;
        font-size: 18px;
        color: #333333;
        letter-spacing: 1.29px;
        margin-bottom: 20px;
        margin-top: 19px;
      }
    }
    .dial_text {
      .dial_text_title {
        font-family: PingFangSC-Regular;
        font-size: 18px;
        color: #333333;
        letter-spacing: 1.29px;
        padding-bottom: 20px;
      }
      .dial_text_desc {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #999999;
        letter-spacing: 1px;
        text-align: justify;
        padding-top: 20px;
        padding-bottom: 19px;
      }
      border-bottom: 1px solid #dddddd;
    }
  }
  // tabs
  .el-tabs__header {
    padding-top: 18px;
    margin: 0px;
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
  }
  // notifications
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
  }
  // contact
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
        margin-left: 8px;
        margin-right: 8px;
      }
      .name {
        font-size: 14px;
        line-height: 20px;
        color: #141111;
        padding-bottom: 20px;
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
  }
  // messages
  .message {
    display: flex;
    flex-direction: column;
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
  .todail {
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: #3daaff;
    letter-spacing: 1px;
    line-height: 24px;
    cursor: pointer;
    padding-left: 40px;
    white-space: nowrap;
  }
  /deep/ .el-dialog__header {
    border-bottom: 1px solid #dddddd;
  }
  .borderbox {
    width: 224px;
    height: 95px;
    border: 1px solid #dddddd;
    border-radius: 5px;
    justify-content: space-around;
    display: flex;
    align-items: center;
  }
  .box1 {
    margin-right: 26px;
  }
  .box2 {
    margin-left: 26px;
  }
}
</style>
