<template>
  <div class="personal-center-container">
    <combine-header></combine-header>
    <user-progress></user-progress>
    <div class="ersonal-center view-md">
      <side-menu-starts></side-menu-starts>
      <div class="child-container">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>
<script>
import SideMenuStarts from "../../components/SideMenuStarts.vue";
import CombineHeader from "../../components/MyClassHeader.vue";
import axios from "axios";
import * as CurriculumAPIs from "../../api/my_curriculum";
import dateFormat from "../../helper/dateFormat";
import defaultHeader from "../../assets/img/icon/default-header.jpg";
import UserProgress from "../../components/UserProgress.vue";
import { mapState, mapActions } from "vuex";
export default {
  data() {
    return {
      product_name: [],
      isbuys: "",
      pro_id: "",
      cur_id: "",
      value: "",
    };
  },
  components: {
    "side-menu-starts": SideMenuStarts,
    "combine-header": CombineHeader,
    "user-progress": UserProgress
  },
  methods: {
    ...mapActions(["getUserInfo", "changeProductId"]),
    goProduct(product_id) {
      this.changeProductId(product_id);
    },
    handleChange(v) {
      setCookies("PRODUCTID", v);
      window.location.reload();
    }
  },
  mounted() {
    document.title = '我的培训'
    this.value = getCookies("PRODUCTID");
  },
  computed: {
    ...mapState({
      currentProjectID: state => state.course.currentProjectID,
      projects_state: state => state.course.projects_state,
      user_info: state => state.auth.userInfo,
      currentProductID: state => state.course.currentProductID,
      isHouner: state => state.course.isHouner
    })
  },
  beforeMount(){
    this.getUserInfo();
  }
};
</script>

<style scoped lang="less">
a {
  color: #333333;
  text-decoration: none;
}
.personal-center-container {
  padding-bottom: 30px;
  background: #f4f3f3;
  min-height: 100vh;
}
.banner {
  margin-top: 100px;
  text-align: center;
}
.ersonal-center {
  margin: 0 auto;
  width: 1200px;
  display: flex;
  align-items: flex-start;
}
.child-container {
  border-left: 1px solid #e5e5e5;
  // padding-left: 49px;
  // padding-right: 20px;
  padding-left: 45px;
  padding-right: 45px;
  padding-top: 40px;
  padding-bottom: 30px;
  // float: left;
  width: 930px;
  // margin-left: 300px;
  margin-left: 10px;
  background: #FFFFFF;
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
}
.ersonal-header {
  width: 100%;
  .ersonal-header-main {
    height: 100%;
    width: 1200px;
    margin: 0 auto;
    display: flex;
  }
}
.proname {
  margin-left: 10px;
  line-height: 100px;
  cursor: pointer;
  color: #3daaff;
}
.user-project {
  height: 157px;
  margin-bottom: 26px;
  padding-top: 26px;
  box-sizing: border-box;
  background: url("../../assets/studyback.jpg");
}
// .view-md {
//   max-width: 1130px;
//   min-width: 800px;
//   margin: 0 auto;
// }
.el-row--flex.is-align-middle {
  align-items: center;
}
.el-row--flex {
  display: flex;
}
.el-row {
  position: relative;
  box-sizing: border-box;
}

.el-button {
  white-space: nowrap;
  cursor: pointer;
  background: #fff;
  text-align: center;
  box-sizing: border-box;
  margin: 0;
  padding: 10px 15px;
}
</style>

