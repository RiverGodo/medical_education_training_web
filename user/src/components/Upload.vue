<template>
<div>
    <el-row :class="isInfo ? 'upload-field2' : 'upload-field'"  justify=space-between>
        <el-row :class="isInfo ? 'upload-row2' : ''" type=flex>
            <!-- <p class="description">最多上传{{maxFileCount}}个{{filtersString}}文件,且不超过{{maxFileSize | file_size_filter}}</p> -->
            <!-- <p class="description">最多上传{{maxFileCount}}个文件,且不超过{{maxFileSize | file_size_filter}}</p> -->
            <div :style="!isInfo ? 'width: 120px !important;' : ''" v-if="this.btnname == 0">
                <el-button type="primary" :class="isInfo ? 'upload-btn2' : 'upload-btn'" @click="handleStartUploadFile">{{isInfo ? btnTitle : '上传图片'}}</el-button>
                <img  v-if="!isInfo" class="showimg" src="../assets/pngicon.png">
                <input type="file" ref="input" class="upload-input" name="file" @change="handleUploadChange2"></br>
            </div>
            <div v-else>
                <el-button   type="primary" class="upload-btn" @click="handleStartUploadFile">上传附件</el-button>
                <img  class="showimg" src="../assets/upicon.png">
                <input type="file" ref="input" class="upload-input2" name="file" @change="handleUploadChange1">
            </div>
        </el-row>
    </el-row>
    <div v-if="!isInfo" class="file-name-field" :style="{'display':showFileName ? 'block':'none'}">
        <span class="fileName"><span class="dscj-webfont-document"></span>{{ fileName }}</span>
        <el-progress :percentage="percentage_improve" class="percentage" status="success"></el-progress>
    </div>
</div>
</template>
<script>
    import { getSign } from '../api/ali_oss'
    import axios from 'axios';
    import { ossHost } from '../config';
    import { MessageBox } from 'element-ui';
    export default {
        props: ['filters', 'maxFileCount', 'maxFileSize', 'currentFileCount', 'homeworkId', 'uploadConfig','btnname','uploadType', 'btnTitle'],
        data() {
            return {
                ossFileName: '',
                filedata: '',
                fileSize: 0,
                fileName: '',
                upload_address: '',
                showFileName: false,
                percentage: 0,
                types:''
            }
        },
        computed: {
            isInfo(){
                return this.uploadType&&this.uploadType==='user-info'
            },
            filtersString() {
                if (this.filters) {
                    return this.filters.map(this.addDot).toString();
                }
                return '';
            },
            percentage_improve() {
                return this.percentage
            }
        },
        filters: {
            file_size_filter(v) {
                return v / 1024 > 1 ? Math.round(v / 1024) + 'mb' : v + 'kb'
            }
        },
        methods: {
            addDot(item) {
                return item = '.' + item;
            },
            handleUploadChange1(event) {
              if(event){
                this.fileSize = event.target.files[0].size / (1024*1024);
                if (this.fileSize > parseInt(this.maxFileSize)) {
                    MessageBox.alert('文件最大不超过' + parseInt(this.maxFileSize) + "M ！", '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return;
                }
                if (this.currentFileCount >= this.maxFileCount) {
                    MessageBox.alert('上传文件数量过多', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return;
                }
                this.fileName = event.target.value.substring(event.target.value.lastIndexOf("\\") + 1, event.target.value
                    .length);
                this.showFileName = true;
                this.handleGetassignKey(event.target.files[0]);
              }
            },
            handleUploadChange2(event) {
              if(event){
                this.fileSize = event.target.files[0].size / (1024*1024);
                if (this.fileSize > parseInt(this.maxFileSize)) {
                    MessageBox.alert('文件最大不超过' + parseInt(this.maxFileSize) + "M ！", '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return;
                }
                if (this.currentFileCount >= this.maxFileCount) {
                    MessageBox.alert('上传文件数量过多', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return;
                }
                this.fileName = event.target.value.substring(event.target.value.lastIndexOf("\\") + 1, event.target.value.length);
                let filesType = event.target.value.substring(event.target.value.lastIndexOf("\\") + 1, event.target.value.length).substr(this.fileName.length - 4)
                if (filesType == '.png' || filesType == '.jpg' || filesType == 'jpeg') {
                   this.showFileName = true;
                   this.handleGetassignKey(event.target.files[0]); 
                }else{
                    MessageBox.alert('请上传图片', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return;
                } 
              }
            },
            handleStartUploadFile(ids) {
                // this.handleUploadChange1()
            },
            handleUploadFile(formData, url, headers) {
                // TODO 上传到OSS上
                var vm = this;
                axios({
                    method: 'POST',
                    url: url,
                    data: formData,
                    onUploadProgress: function (progressEvent) {
                        var progress = Math.round(progressEvent.lengthComputable ? progressEvent.loaded *
                            100 / progressEvent.total : 0);
                        vm.percentage = progress;
                    },
                }).then(res => {
                    // if (res.statusText == 'OK') {
                        this.showFileName = false;
                        this.percentage = 0;
                        const val = {
                            name: this.fileName,
                            size: this.fileSize,
                            url: url + this.ossFileName,
                            datetime: new Date()
                        }
                        if(this.homeworkId) this.$emit('uploadComplete', this.homeworkId, val)
                        else this.$emit('uploadComplete', val)
                    // }
                });
            },
            handleGetassignKey(fileItem) {
                this.$emit('uploadDisable')
                var date = new Date();
                date = date.toGMTString();
                getSign(fileItem.type, date, this.uploadConfig.bucket, this.uploadConfig.dir, fileItem.name, 'POST').then(res => {
                    if (res.data.res_code == 1) {
                        this.ossFileName = res.data.data.filename;      
                        const formData = new FormData();
                        formData.append('key', res.data.data.filename);
                        formData.append('OSSAccessKeyId', res.data.data.accessKeyID);
                        formData.append('success_action_status', '200');
                        formData.append('signature', res.data.data.sign);
                        formData.append('policy', res.data.data.policyBase64);
                        formData.append('file', fileItem);
                        this.handleUploadFile(
                            formData,
                            encodeURI(
                                ossHost,
                            )
                        );
                    }
                })
            },
            handleRemoveFile() {
            }
        }
    }
</script>
<style lang="less">
    .upload-row2{
        height: 36px;
    }
    .upload-field {
        display: flex;
        align-items: center;
        padding-top: 30px;
        padding-right: 11px;
    }
     .upload-field2 {
        display: flex;
        align-items: center;
        padding-right: 11px;
        height: 36px;
        position: relative;
    }
    // .file-name-field {
    //         display: flex;
    //         flex-direction: column;
    //         align-self: center;
    //         width: 250px;
    //         // margin: {
    //         //     top: 9px;
    //         //     right: 25px;
    //         // }
    //         margin-top: 9px;
    //         margin-right: 25px;
    //         .fileName {
    //             font-size: 14px;
    //             color: #333333;
    //             line-height: 14px;
    //             overflow: hidden;
    //             text-overflow: ellipsis;
    //             white-space: nowrap;
    //         }
    //         .dscj-webfont-document {
    //             color: #8492A6;
    //             margin-right: 8px;
    //         }
    //         .percentage {
    //             .el-progress-bar__outer {
    //                 height: 2px !important;
    //             }
    //             .el-progress__text i {
    //                 display: none;
    //             }
    //             .el-progress-bar {
    //                 background-color: #CCCCCC;
    //             }
    //             .el-progress-bar__outer {
    //                 background-color: #CCCCCC;
    //             }
    //             .el-progress-bar__inner {
    //                 background-color: #63758F;
    //             }
    //         }
    //     }
    .upload-input {
        position: absolute;
        top: 0;
        left: 0;
        margin: 0;
        padding: 0;
        width: 120px;
        height: 34px;
        cursor: pointer;
        opacity: 0;
        filter: alpha(opacity=0);
    }
    .upload-input2 {
        position: absolute;
        top: 0;
        left: 0;
        width: 100px;
        height: 34px;
        cursor: pointer;
        opacity: 0;
        filter: alpha(opacity=0);
    }
    .upload-btns {
        border-radius: 4px;
        height: 40px;
        line-height: 0;
        font-size: 14px;
        color: #FFFFFF;
        letter-spacing: 1px;
        border: none;
        position: relative;
    }
    .upload-btn{
        width: 160px;
        .upload-btns;
    }
    .upload-btn2{
        width: 120px;
        .upload-btns;
        padding: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        height: 36px;
    }
    .showimg{
        position: absolute;
        left: 10px;
        top: 8px;
    }
    .description {
        align-self: center;
        color: #808080;
        text-align: right;
        font-size: 13px;
        color: #757575;
        line-height: 14px;
        letter-spacing: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .remove-file {
        color: skyblue;
        font-size: 12px;
        cursor: pointer;
    }
</style>