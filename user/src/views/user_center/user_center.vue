<template>
  <div class="personal-center-container">
    <combine-header></combine-header>
    <el-row class="personal-center view-md">
      <side-menu-per></side-menu-per>
      <div class="child-container">
        <router-view></router-view>
      </div>
    </el-row>
  </div>
</template>
<script>
import SideMenuPer from "../../components/SideMenuPer.vue";
import CombineHeader from "../../components/CombineHeader.vue";
export default {
  components: {
    "side-menu-per": SideMenuPer,
    "combine-header": CombineHeader
  },
  mounted(){
    document.title = '个人中心'
  }
};
</script>
<style scoped lang = "less">
a {
  color: #333333;
  text-decoration: none;
}
.personal-center-container {
  padding-bottom: 30px;
}
.banner {
  margin-top: 100px;
  text-align: center;
}
.personal-center {
  margin: 90px auto;
  width: 1200px;
}
.child-container {
  border-left: 1px solid #e5e5e5;
  padding-left: 49px;
  padding-right: 20px;
  float: left;
  width: 830px;
  margin-left: 300px;
}
</style>
