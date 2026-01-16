<template>
    <div class="showids">
      <div class="showids_main">
        <div  class="showids_main_title">
          <p>实名认证</p>
          <img @click="showDialog()" src="../assets/close.png" alt="">
        </div>
        <div class="showids_main_bottom">
          <p>请先进行实名认证，认证后即可看课！</p>
          <div class="showids_main_button"> 
            <button class="hidedialog" @click="showDialog()">取消</button>
            <button class="goinfo" @click="goinfo()">立即认证</button>
          </div>
        </div>
      </div>
    </div>
</template>
<script>
export default {
    methods:{
        goinfo(){
          this.$router.push({ name:"personal-info" })
        },
        showDialog(){
            this.$emit('isshowDia', 0);
        }
    }
}
</script>
<style lang="less" scoped>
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
      background: url(../assets/idback.png) no-repeat;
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
}
</style>
