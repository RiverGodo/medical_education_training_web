<template>
  <div>
    <div
      v-for="(t, i) in list"
      :key="i"
      class="c-view"
    >
    <div v-show="i + 1 !== list.length" :style="t.finish_state == 2 ? 'background: rgba(35,155,249,0.50);':'background: #FFFFFF;border: 1px solid rgba(35,155,249,0.50);'" class="c-line">

    </div>
      <div @click="openCouse(i)" class="c-title">
        <!-- <img v-if="i === 0" class="star-imgs" :src="starImg"/> -->
        <!-- <span v-if="i === 0" :class="t.is_lock ? 'c-lock' : 'c-num'">0%</span> -->
        <!-- <div class="c-line"></div> -->
        <div class="c-title-float">
            <img v-show="i + 1 !== list.length && t.finish_state == 1" style="width: 16px;height: 16px;left: 14px;" :src="flow2" alt="" />
            <img v-show="i + 1 !== list.length && t.finish_state == 0" :src="flow3" alt="" />
            <img v-show="i + 1 !== list.length && t.finish_state == 2" :src="flow1" alt="" />
            <img v-show="i + 1 === list.length" :src="flow4" alt="" />
            <div class="hide-block"></div>
        </div>
        <span class="c-course-title"
          >{{ t.index < 10 ? "0" + t.index : t.index
          }}<span>{{ t.title }}</span></span
        >
        <div v-if="t.show" class="c-title-right">
          <img :src="open2" alt="" />
          <p>收起</p>
        </div>
        <div v-else class="c-title-right">
          <img :src="packup2" alt="" />
          <p>展开</p>
        </div>
      </div>
      <div class="c-desc" v-show="t.show">
        <div
          v-for="(p, d) in t.chapter_list"
          :key="d"
          :class="t.chapter_list[d].show ? 'c-open-it' : 'c-it'"
        >
          <div v-show="t.show_mode == 0">
            <!-- <img v-if="i == (list.length - 1)" class="star-imgs" :src="successImg"/> -->
            <!-- <span v-if="t.rate != '0%'" :class="t.is_lock ? 'c-lock' : 'c-num'">{{i == (list.length - 1) ? '100%' : t.rate}}</span> -->
            <div @click="openItem(p, d, i)" class="it-head">
              <!-- <img :class="t.childen[d].show ? 'c-open' : 'c-put'" :src="t.childen[d].show ? openImg : putImg"> -->
              <span class="chapter-title"
                :class="
                  t.chapter_list[d].finish_state === 2
                    ? 'a-finish1'
                    : 'a-other1'
                "
                >{{ t.chapter_list[d].group_name }}</span
              >
              <img v-if="t.chapter_list[d].show" :src="courseclose" alt="" />
              <img v-else :src="courseopen" alt="" />
              <!-- <div v-if="t.childen[d].is_lock" class="it-right">未解锁</div>
                        <div v-if="t.childen[d].isStudys" class="it-right c-it-go">学习中</div>
                        <div v-else-if="t.childen[d].finish_state === 2" class="it-right">已学完</div> -->
            </div>
          </div>
          <div class="c-children" v-if="t.chapter_list[d].show">
            <div
              class="c-item"
              v-for="(it, j) in t.chapter_list[d].children"
              :key="j"
              @mouseover="handleover(i,d,j)"
              @mouseout="handleout(i,d,j)"
            >
              <div style="display: flex;align-items:center;" @click.stop="goVideo(it, t.index, t.id, i, d, j)" v-if="it.type == 4">
                  <img
                  style="width: 18px;height: 18px;"
                  :id="'overimg'+i+d+j"  
                  :class="it.type == 3 ? 'c-img3' : 'c-img'"
                  :src="scoreImg"
                />
                <img
                  :id="'overimgs'+i+d+j"  
                  :class="it.type == 3 ? 'c-img3' : 'c-img'"
                  :src="scoreImg2"
                  style="display: none;width: 18px;height: 18px;"
                />
                <span v-if="it.id === t.record_last_section_id" :id="'studycolor'+i+d+j" class="g-study1"
                  >考官评分表：{{ it.group_name }}</span
                >
                <span
                  v-else
                  :class="it.finish_state === 2 ? 'a-finish1' : 'a-other1'"
                  :id="'studycolor'+i+d+j"
                  >考官评分表：{{ it.group_name }}</span
                >
              </div>
              <div
                style="display: flex;align-items:center;width: 100%;"
                @click="goVideo(it, t.index, t.id, i, d, j)"
                v-else
              >
                <img
                  :id="'overimg'+i+d+j"  
                  :class="it.type == 3 ? 'c-img3' : 'c-img'"
                  :src="imgtypes[it.type]"
                />
                <img
                  :id="'overimgs'+i+d+j"  
                  :class="it.type == 3 ? 'c-img3' : 'c-img'"
                  :src="imgtypes2[it.type]"
                  style="display: none;"
                />
                <span
                  v-if="it.id === t.record_last_section_id"
                  :id="'studycolor'+i+d+j"
                  class="g-study1" >
                  {{ it.group_name }}
                  <span v-if="it.type == 5">：
                    <span style="text-decoration: underline;">点击观看直播
                    <span v-if="showActiveLive(it.play_start_time, it.play_end_time, it.is_lock)" style="margin-left:10px;color: red;">直播火热进行中！</span>
                    <span v-if="setShow(it.play_start_time)" class="link-group-red">直播开播时间：{{it.play_start_time}}</span>
                  </span>
                </span>
                </span>
                <span
                  v-else
                  :class="it.finish_state === 2 ? 'a-finish1' : 'a-other1'"
                   :id="'studycolor'+i+d+j"> 
                  {{ it.group_name }}
                  <span v-if="it.type == 5">：<span style="text-decoration: underline;">点击观看直播
                    <span v-if="showActiveLive(it.play_start_time, it.play_end_time, it.is_lock)" style="margin-left:10px;color: red;">直播火热进行中！</span>
                  </span>
                  <span v-if="setShow(it.play_start_time)" class="link-group-red">直播开播时间：{{it.play_start_time}}</span>
                </span>
                </span>
                <div class="item-right-block" v-if="it.is_lock === false && it.finish_state === 2">
                  <img class="item-right item-img" :src="finishImg" />
                  <p>已学完</p>
                </div>
                <div class="item-right-block" v-else-if="it.is_lock === false && it.finish_state === 1&&isLiveLock(it)">
                  <img class="item-right item-img" :src="nogoing" />
                  <p>学习中</p>
                </div>
                <div class="item-right-block" v-else-if="it.is_lock === false && it.finish_state === 0&&isLiveLock(it)">
                  <img class="item-right item-img" :src="nosee" />
                  <p>已解锁</p>
                </div>
                <div class="item-right-block" v-else>
                  <img class="item-right item-img" :src="lockImg" />
                  <p>未解锁</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import dataImg from "../../../assets/catalog/data.png";
import dataImg2 from "../../../assets/catalog/data2.png";
import caseImg from "../../../assets/catalog/case.png";
import finishImg from "../../../assets/catalog/finish.png";
import lockImg from "../../../assets/catalog/lock.png";
import openImg from "../../../assets/catalog/open.png";
import putImg from "../../../assets/catalog/put.png";
import testImg from "../../../assets/catalog/test.png";
import testImg2 from "../../../assets/catalog/test2.png";
import videoImg from "../../../assets/catalog/video.png";
import videoImg2 from "../../../assets/catalog/video2.png";
import starImg from "../../../assets/course/star.png";
import successImg from "../../../assets/course/success.png";
import scoreImg from "../../../assets/catalog/scorefalse.png";
import scoreImg2 from "../../../assets/catalog/scoretrue.png";
import flow1 from "../../../assets/course/flow1.png";
import flow2 from "../../../assets/course/flow2.png";
import flow3 from "../../../assets/course/flow3.png";
import flow4 from "../../../assets/course/flow4.png";
import open2 from "../../../assets/course/open2.png";
import packup2 from "../../../assets/course/packup2.png";
import courseclose from "../../../assets/course/courseclose.png";
import courseopen from "../../../assets/course/courseopen.png";
import nosee from "../../../assets/course/nosee.png";
import nogoing from "../../../assets/course/ongoing.png";
import activeLink from "../../../assets/catalog/active-link.png";
import defaultLink from "../../../assets/catalog/default-link.png";

export default {
  name: "",
  props: {
    projectId: {},
    changeIDs: {},
    isForSale: {}
  },
  data() {
    return {
      starImg,
      successImg,
      dataImg,
      caseImg,
      finishImg,
      lockImg,
      openImg,
      putImg,
      testImg,
      videoImg,
      flow1,
      flow2,
      flow3,
      flow4,
      open2,
      packup2,
      courseclose,
      courseopen,
      nosee,
      nogoing,
      scoreImg,
      scoreImg2,
      imgtypes: [videoImg, testImg, caseImg, dataImg, '',defaultLink],
      imgtypes2: [videoImg2, testImg2, caseImg, dataImg2, '',activeLink],
      activeIndexs: [],
      list: [] // type 0 视频 1 测验 2 案例 3 资料 4 考官评分表
    };
  },
  watch: {
    changeIDs(val) {
      this.getData();
    }
  },
  methods: {
    showActiveLive(startTime, endTime, lock){
        return lock == false&&(new Date(startTime)< new Date()&&new Date() < new Date(endTime))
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
    handleover(pro,cous,dom){
        if (document.getElementById('overimg'+pro+cous+dom)) {
            document.getElementById('overimg'+pro+cous+dom).style.display = 'none'
            document.getElementById('overimgs'+pro+cous+dom).style.display = 'block'
            if (document.getElementById('studycolor'+pro+cous+dom)) {
                document.getElementById('studycolor'+pro+cous+dom).style.color = "#239BF9"
            }
        }
    },
    handleout(pro,cous,dom){
        if (document.getElementById('overimg'+pro+cous+dom)) {
            document.getElementById('overimg'+pro+cous+dom).style.display = 'block'
            document.getElementById('overimgs'+pro+cous+dom).style.display = 'none'
            if (document.getElementById('studycolor'+pro+cous+dom)) {
              document.getElementById('studycolor'+pro+cous+dom).style.color = "#333333"
            }
        }  
    },
    setTimeClass(t, i) {
      return i == this.list.length - 1
        ? "last-catalog-items"
        : t.rate == "0%" && t.curriculum_or_catalog == "catalog"
        ? "first-catalog-items"
        : i === 0
        ? "time-first-view"
        : t.curriculum_or_catalog == "curriculum"
        ? "kc-line"
        : t.is_lock
        ? "lock-line"
        : "title-line";
    },
    openItem(t, i, h) {
      this.list[h].chapter_list[i].show = !this.list[h].chapter_list[i].show;
      this.$forceUpdate();
    },
    openCouse(i) {
      this.list[i].show = !this.list[i].show;
      this.$forceUpdate();
    },
    getData() {
      PostData("curriculum_online/getCatalogList", {
        product_id: +getCookies("PRODUCTID")
      }).then(r => {
        if (r.res_code == 1) {
          this.list = r.data[0].online_list;
          const record_last_online_id = r.data[0].record_last_online_id;
          if (this.list.length > 0) {
            this.list.map((t, i) => {
              t.show = true;
              t.chapter_list.forEach((dist,ihx) => {
                console.log(dist,ihx);
                dist.show = true
              });
              if (i) {
                if (
                  t.curriculum_or_catalog == "catalog" &&
                  t.curriculum_id == this.list[i - 1].curriculum_id
                ) {
                  t.record_last_chapter_id =
                    t.curriculum_id === record_last_online_id
                      ? this.list[i - 1].record_last_chapter_id
                      : 0;
                  t.record_last_section_id =
                    t.curriculum_id === record_last_online_id
                      ? this.list[i - 1].record_last_section_id
                      : 0;
                  // t.is_lock = this.list[i-1].is_lock
                  let arr = [];
                  if (t.children.length > 0) {
                    t.children.map(it => {
                      arr.push(it.id);
                      // if(t.is_lock) it.is_lock = t.is_lock
                    });
                  }
                  t.isStudys =
                    t.curriculum_id === record_last_online_id &&
                    arr.includes(t.record_last_section_id);
                }
              }
            });
            // let listfirst = []
            // let listsecond = []
            // for (let p = 0; p < this.list.length; p++) {
            //     if (this.list[p].curriculum_or_catalog == 'curriculum') {
            //         this.list[p].childen = []
            //         listfirst.push(this.list[p])
            //     }else{
            //         listsecond.push(this.list[p])
            //     }
            // }
            // for (let k = 0; k < listfirst.length; k++) {
            //     for (let j = 0; j < listsecond.length; j++) {
            //         if (listfirst[k].curriculum_id == listsecond[j].curriculum_id) {
            //             listfirst[k].childen.push(listsecond[j])
            //         }
            //     }
            // }
            // this.list = listfirst
            // console.log(this.list);
          }
        }
      });
    },
    getCourseLen(i){
      let len = 0
      this.list.map((t, l) => {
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
    forSaleTipe(){
      const h = this.$createElement;
      this.$msgbox({
        customClass: 'for-sale-courses',
        title: '', 
        message: h('p', {style: {textAlign: 'left', fontSize: '18px', textAlign: 'center',color: '#333'}}, '当前课程暂未开放学习'),
        showConfirmButton: false
      });
    },
    async goVideo(it, index, cid, i, x, m) {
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
            this.$config.sendLogTypes(1);
            if(it.type == 5&&it.link_url){
              sessionStorage.setItem('DirectCompletion', 1)
            }
            const courseLen = i > 0 ? this.getCourseLen(i) : i
            const scorllHeight = (courseLen + x + m + 1) * 40 + 62;
            sessionStorage.setItem('VIDEOSCROLLTOP',scorllHeight)
            window.location.href ="/course-detail?curid=" +`${it.curriculum_id}` +"&product_id=" +`${getCookies("PRODUCTID")}`;
            // window.location.href ="/course-detail?curid=" +`${it.curriculum_id}` +"&product_id=" +`${getCookies("PRODUCTID")}&catalogCurid=` +`${it.curriculum_id}`;
          }
        });
      }
      let f1 = async() => {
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
          }else {
            this.$emit('openAuthenticationTips')
          }
        }
      }
      await f1()
    }
  },
  mounted() {
    this.getData();
  }
};
</script>
<style lang="less" scoped>
.link-group-red{
    font-size: 14px;
    letter-spacing: 0;
    line-height: 24px;
    margin-bottom: 10px;
    margin-left: 20px;
    cursor: pointer;
    color: red;
  }
.c-course-title {
  font-family: PingFangSC-Medium;
  font-size: 18px;
  color: #333333;
  letter-spacing: 0;
  font-weight: 900;
}
.chapter-title{
  font-family: PingFangSC-Medium;
  font-weight: 900;
}
/deep/ .time-first-view .ivu-timeline-item-head {
  display: none !important;
  top: 26px !important;
  border: none !important;
}
/deep/ .kc-line .ivu-timeline-item-head-blue {
  display: none !important;
}
/deep/ .first-catalog-items .ivu-timeline-item-head,
/deep/ .last-catalog-items .ivu-timeline-item-head {
  display: none !important;
}
/deep/ .lock-line:last-child .ivu-timeline-item-head {
  display: none !important;
}
/deep/ .title-line .ivu-timeline-item-head-blue,
/deep/ .lock-line .ivu-timeline-item-head-blue {
  top: 28px !important;
}
/deep/ .ivu-timeline-item-tail {
  top: 28px !important;
  left: 5px !important;
}
/deep/ .ivu-timeline-item {
  padding: 0 !important;
}
/deep/ .ivu-timeline-item-content {
  top: 0;
  padding-bottom: 0;
}
/deep/ .title-line .ivu-timeline-item-head {
  width: 10px;
  height: 10px;
  background-color: #3daaff;
  border: none;
}
/deep/.lock-line .ivu-timeline-item-head {
  width: 10px;
  height: 10px;
  background-color: #ddd;
  border: none;
}
.c-view {
  padding-left: 40px;
  position: relative;
  // border-left: 4px double rgba(35, 155, 249, 0.5);
  // margin-bottom: 2px;
  .c-open {
    width: 8px;
  }
  .c-line{
    position: absolute;
    border-radius: 1.5px;
    width: 4px;
    height: 100%;
    left: 20px;
    z-index: 2;
    top: 24px;
  }
  .c-it-go {
    height: 24px;
    width: 65px;
    border-radius: 12px;
    background-color: #3daaff;
    color: #fff;
    font-size: 14px;
    text-align: center;
    line-height: 24px;
  }
  .c-put {
    width: 6px;
  }
  .c-title {
    display: flex;
    font-size: 14px;
    align-items: center;
    font-family: PingFangSC-Medium;
    // border-bottom: 1px solid #f0f0f7;
    background: #ebf6ff;
    border-radius: 2px;
    // border-radius: 2px;
    height: 34px;
    position: relative;
    cursor: pointer;
    margin-bottom: 2px;
    .c-title-float {
      position: absolute;
      width: 40px;
      height: 34px;
      background: #ebf6ff;
      border-radius: 2px;
      left: -40px;
      img {
        width: 12px;
        height: 12px;
        position: absolute;
        left: 16px;
        top: 12px;
        z-index: 3;
      }
      .hide-block{
        width: 12px;
        height: 12px;
        position: absolute;
        left: 16px;
        top: 12px;
        background: #ebf6ff;
        z-index: 2;
      }
    }
    .c-title-right {
      display: flex;
      align-items: center;
      margin-left: auto;
      margin-right: 34px;
      cursor: pointer;
      img {
        width: 16px;
        height: 16px;
        margin-right: 5px;
      }
      p {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #999999;
        letter-spacing: 0;
      }
    }
  }
  .c-pos {
    position: absolute;
    left: -8px;
    top: 21.5px;
  }
  .star-imgs {
    position: absolute;
    left: -25px;
    top: 25px;
    width: 12px;
    height: 12px;
  }
  .c-lock {
    .c-pos;
    color: #ddd;
  }
  .c-num {
    .c-pos;
    color: #3daaff;
  }
  .c-it {
    // padding: 18px 20px;
    padding-top: 14px;
    // padding-bottom: 14px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    border-bottom: 1px solid #f0f0f7;
    cursor: pointer;
  }
  .it-head {
    height: 24px;
    display: flex;
    align-items: center;
    position: relative;
    margin-bottom: 15px;
    font-weight: bold;
    .it-right {
      position: absolute;
      right: 0;
    }
    img {
      width: 12px;
      // height: 6.5px;
      margin-left: auto;
      margin-right: 42px;
    }
  }
  .a-finish1 {
    color: rgb(51, 51, 51);
    word-break: break-all;
    font-size: 16px;
  }
  .a-other1 {
    color: #333333;
    word-break: break-all;
    font-size: 16px;
  }
  .g-study1 {
    color: rgb(51, 51, 51);
    word-break: break-all;
  }
  .c-open-it {
    // padding: 18px 20px 0 20px;
    padding-top: 14px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    border-bottom: 1px solid #f0f0f7;
    padding-bottom: 16px;
    cursor: pointer;
    .c-children {
      // margin-top: 15px;
      background: #f9f9f9;
      border-radius: 2px;
      padding-top: 16px;
      padding-bottom: 16px;
    }
    .c-item {
      // height: 20px;
      display: flex;
      align-items: center;
      margin-bottom: 12px;
      // padding: 0 20px;
      padding-left: 13px;
      padding-right: 20px;
      position: relative;
      font-family: PingFangSC-Regular;
      font-size: 16px;
      .item-right {
        // position: absolute;
        // right: 0;
        margin-left: auto;
      }
      .item-img {
        width: 15px;
        height: 15px;
      }
      .item-right-block {
        display: flex;
        align-items: center;
        margin-left: auto;
        img {
          width: 16px;
          height: 16px;
          margin-right: 5px;
        }
        p {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
        }
      }
    }
    .c-item:nth-last-child(1) {
      margin-bottom: 0px;
    }
    .c-img {
      width: 16px;
      min-height: 16px;
      margin-right: 13px;
    }
    .c-img3 {
      width: 15px;
      margin-right: 13px;
    }
  }
}
</style>
