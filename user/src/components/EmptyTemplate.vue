<template>
  <div class="empty-template">
    <el-row type="flex" justify="center" align="middle">
      <div class="container">
        <img src="../assets/empty.png">
        <slot></slot>
      </div>
    </el-row>
  </div>
</template>
<script>
export default {};
</script>
<style lang="less">
.empty-template {
  margin-top: 80px;
  .container {
    img {
      min-width: 180px;
      max-width: 180px;
      min-height: 180px;
      max-height: 180px;
      margin: 0 auto;
      display: block;
    }
    p {
      font-size: 16px;
      color: #999999;
      letter-spacing: 1px;
      line-height: 24px;
      width: 100%;
      text-align: center;
      margin-top: 39px;
      .link {
        color: #3daaff;
        cursor: pointer;
      }
    }
  }
}
</style>