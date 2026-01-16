<template>
  <p id="loading" :style="{ fontSize: size + 'px' }">
    <i class="el-icon-loading"></i>
  </p>
</template>
<style lang='less' scoped>
#loading {
  text-align: center;
  width: 50%;
  color: #ccc;
  margin-top: 25px;
  margin-bottom: 25px;
  margin-left: auto;
  margin-right: auto;
}
</style>
<script >
export default {
  mounted() {},
  props: {
    size: {
      type: Number,
      default: 25
    }
  }
};
</script>