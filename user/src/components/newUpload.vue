<template>
  <el-row class="upload-avator-field">
      <slot name="pic" ></slot>
      <div v-if="!text" class="upload-btn" @click="handleStartUploadFile">
        <slot name="btn-name"></slot>
      </div>
      <p class="description">
        <slot name="warning"></slot>
      </p>
      <el-button  type="text" v-if="text" @click="handleStartUploadFile">
        <slot name="btn-name"></slot>
      </el-button>
      <input type="file" ref="input" class="upload-input" name="file" v-on:change="handleUploadChange" :accept="filtersString" >
  </el-row>
</template>
<script>
import { getSign } from "../api/ali_oss";
import axios from "axios";
import { ossHost } from "../config";
import { MessageBox } from "element-ui";
export default {
  props: [ "filters", "maxFileCount", "maxFileSize", "currentFileCount", "homeworkId", "text" ],
  data() {
    return {
      ossFileName: "",
      filedata: "",
      fileSize: 0,
      fileName: "",
      upload_address: "",
      showFileName: false,
      percentage: 0,
      showbtn:false,
    };
  },
  computed: {
    filtersString() {
      if (this.filters) {
        return this.filters.map(this.addDot).toString();
      }
      return "";
    },
    percentage_improve() {
      return this.percentage;
    }
  },
  methods: {
    addDot(item) {
      return (item = "." + item);
    },
    handleUploadChange(event) {
      this.fileSize = event.target.files[0].size / 1024;
      if (this.fileSize > parseInt(this.maxFileSize)) {
        MessageBox.alert("文件过大", "提示", {
          confirmButtonText: "确定",
          callback: action => {}
        });
        return;
      }
      if (this.currentFileCount >= this.maxFileCount) {
        MessageBox.alert("上传文件数量过多", "提示", {
          confirmButtonText: "确定",
          callback: action => {}
        });
        return;
      }
      this.fileName = event.target.value.substring(
        event.target.value.lastIndexOf("\\") + 1,
        event.target.value.length
      );
      this.showFileName = true;
      this.handleGetassignKey(event.target.files[0]);
    },
    handleStartUploadFile() {
      this.$refs.input.click();
    },
    handleUploadFile(formData, url, headers) {
      // TODO 上传到OSS上
      var vm = this;
      axios({
        method: "POST",
        url: url,
        data: formData,
        onUploadProgress: function(progressEvent) {
          var progress = Math.round(
            progressEvent.lengthComputable ? (progressEvent.loaded * 100) / progressEvent.total : 0
          );
          vm.percentage = progress;
        }
      }).then(res => {
        if (res.statusText == "OK") {
          this.showFileName = false;
          this.percentage = 0;
          this.$emit("uploadComplete", this.homeworkId, {
            name: this.fileName,
            size: this.fileSize,
            url: url + this.ossFileName,
            datetime: new Date()
          });
        }
      });
    },
    handleGetassignKey(fileItem) {
      var date = new Date();
      date = date.toGMTString();
      getSign(fileItem.type, date, "jhyl-static-file", "user_task", fileItem.name, "POST" ).then(res => {
        if (res.data.res_code == 1) {
          this.ossFileName = res.data.data.filename;
          const formData = new FormData();
          formData.append("key", res.data.data.filename);
          formData.append("OSSAccessKeyId", res.data.data.accessKeyID);
          formData.append("success_action_status", "200");
          formData.append("signature", res.data.data.sign);
          formData.append("policy", res.data.data.policyBase64);
          formData.append("file", fileItem);
          this.handleUploadFile(formData, encodeURI(ossHost));
        }
      });
    },
    handleRemoveFile() {}
  }
};
</script>
<style lang="less" scoped>
.upload-avator-field {
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding-bottom: 16px;
  .file-name-field {
    display: flex;
    flex-direction: column;
    align-self: center;
    width: 250px;
    margin-top: 9px;
    margin-right: 25px;
    .fileName {
      font-size: 14px;
      color: #333333;
      line-height: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dscj-webfont-document {
      color: #8492a6;
      margin-right: 8px;
    }
    .percentage {
      .el-progress-bar__outer {
        height: 2px !important;
      }
      .el-progress__text i {
        display: none;
      }
      .el-progress-bar {
        background-color: #cccccc;
      }
      .el-progress-bar__outer {
        background-color: #cccccc;
      }
      .el-progress-bar__inner {
        background-color: #63758f;
      }
    }
  }
}
.upload-input {
  position: absolute;
  top: 0;
  right: 0;
  margin: 0;
  padding: 0;
  font-size: 20px;
  cursor: pointer;
  opacity: 0;
  filter: alpha(opacity=0);
}
.upload-btn {
  border-radius: 50%;
  width: 120px;
  height: 120px;
  line-height: 118px;
  border: none;
  font-family: PingFangSC-Medium;
  font-size: 16px;
  color: #ffffff;
  letter-spacing: 1px;
  text-align: center;
  cursor: pointer;
  position: absolute;
  background: rgba(51,51,51,0.50);
}
.description {
  align-self: center;
  color: #808080;
  text-align: right;
  font-size: 13px;
  color: #757575;
  line-height: 14px;
  letter-spacing: 1px;
  margin-top: 20px;
  text-align: left;
}
.remove-file {
  color: skyblue;
  font-size: 12px;
  cursor: pointer;
}
</style>