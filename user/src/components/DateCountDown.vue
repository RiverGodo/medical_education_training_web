<template>
  <div class="time-panel">
    <span v-html="day" class="day"></span>天
    <span v-html="hour" class="hour"></span> &nbsp;:&nbsp;
    <span v-html="minute"></span>
  </div>
</template>
<script>
export default {
  props: {
    startTime: {
      type: String,
      reuqired: true
    },
    endTime: {
      type: String,
      reuqired: true
    }
  },
  data() {
    return {
      day: "",
      hour: "",
      minute: "",
      count: {},
      timer: null
    };
  },
  mounted() {
    this.startTimeFuc(this.startTime, this.endTime);
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    /**
     * @function startTimeFuc
     * @param  {string} s {开始时间}
     * @param  {string} e {结束时间}
     */
    startTimeFuc(s, e) {
      var start_time = new Date(s).getTime();
      var end_time = new Date(e).getTime();
      var _between = end_time - new Date().getTime();
      var _began = start_time - new Date().getTime();
      /**
       * 判断是否开始（开始时间小于现在时间）
       */
      if (_began < 0 || s.indexOf("0000") > -1 || e.indexOf("0000") > -1) {
        this.day = "<span class='span'>-</span><span class='span'>-</span>";
        this.hour = "<span class='span'>-</span><span class='span'>-</span>";
        this.minute = "<span class='span'>-</span><span class='span'>-</span>";
        return false;
      }
      var _days = "", _hours = "", _minutes = "", day_convers = 24 * 60 * 60 * 1000;
      var _day = this.dateFilter(parseInt(_between / day_convers));
      var __hour = (_between / day_convers - parseInt(_between / day_convers)) * 24;
      var _hour = this.dateFilter(parseInt(__hour));
      var _minute = this.dateFilter(parseInt((__hour - parseInt(__hour)) * 60));
      var _day_list = _day.split("");
      var _hour_list = _hour.split("");
      var _minute_list = _minute.split("");
      _day_list.map(item => {
        _days += "<span class='span'>" + item + "</span>";
      });
      _hour_list.map(item => {
        _hours += "<span class='span'>" + item + "</span>";
      });
      _minute_list.map(item => {
        _minutes += "<span class='span'>" + item + "</span>";
      });
      this.day = _days;
      this.hour = _hours;
      this.minute = _minutes;
      this.setInervalFuc();
    },
    setInervalFuc() {
      clearInterval(this.timer);
      this.timer = setInterval(_ => {
        this.startTimeFuc(this.startTime, this.endTime);
      }, 60000);
    },
    dateFilter(v) {
      return v > 9 ? v.toString() : "0" + v.toString();
    }
  }
};
</script>
<style lang="less">
.time-panel {
  display: inline;
  .span {
    display: inline-block;
    width: 20px;
    height: 30px;
    background: #ffffff;
    border: 1px solid #e5e5e5;
    line-height: 30px;
    text-align: center;
    margin-left: 2px;
  }
  .day {
    margin-right: 5px;
  }
  .hour {
    margin-left: 5px;
  }
}
</style>