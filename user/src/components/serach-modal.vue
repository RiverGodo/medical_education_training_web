
<template>
<el-dialog :title="`修改${title}`" :before-close="handleClose" :visible.sync="dialogVisible" width="45%">
   <div class="serach-modal">
    <div class="main-view">
        <el-input class="input-view" v-model="keyword" @input="serachChange" :placeholder="`请输入${title}`"></el-input>
        <el-button class="btn-view" type="primary" @click="save">确 定</el-button>
    </div>
    <div class="serach-list">
        <div v-for="(t,i) in list" @click="select(t)" :key="i" class="list-view">
            <div class="item">{{t.title}}</div>
        </div>
    </div>
   </div>
</el-dialog>
</template>

<script>
    export default {
        name: '',
        props: {
            title: {},
            types: ''
        },
        data() {
            return {
                dialogVisible: false,
                keyword: '',
                list: [],
                item: null
            }
        },
        methods: {
            save(){
                const d = this.item ? this.item : {title: this.keyword, id: null}
                this.$emit('saveSelect', d)
                this.dialogVisible = false
                this.clear()
            },
            select(t){
                this.keyword = t.title
                this.item = t
            },
            clear(){
                this.list = []
                this.keyword = ''
                this.item = null
            },
            handleClose(done) {
                this.clear()
                done()
            },
            getCompany(keyword, url){
                if(keyword){
                    PostData(url, {keyword}).then((r) => {
                        if(r.res_code == 1){
                            this.list = r.data || []
                        }
                    })
                }
            },
            serachChange(val){
                if(this.types == 'company_name') this.getCompany(val, '/user/getCompanyList')
                if(this.types == 'college_name') this.getCompany(val, '/user/getColleges')
            }
        }
    }
</script>

<style lang="less" scoped>
    .serach-modal{
        padding-bottom: 30px;
        .main-view{
            display: flex;
            /deep/.input-view > .el-input__inner{
                border-top-right-radius: 0 !important;
                border-bottom-right-radius: 0 !important;
            }
            .btn-view{
                border-top-left-radius: 0 !important;
                border-bottom-left-radius: 0 !important;
            }
        }
        .serach-list{
            height: 400px;
            overflow: hidden;
            overflow-y: auto;
        }
        .list-view{
            .item{
                height: 40px;
                line-height: 40px;
                cursor: pointer;
                &:hover{
                    color: #239BF9;
                }
            }
        }
    }
</style>