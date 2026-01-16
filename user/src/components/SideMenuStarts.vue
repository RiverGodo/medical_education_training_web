<template>
    <div class='sidebar-container' id='hole-view'>
        <el-row class="sidebar">
            <ul>
                <li :key="index" v-for="(menu, index) in newMenuList">
                    <div>
                        <router-link
                            :class="{'active': isCurrentMenu(menu)}"
                            :to="{ name: menu.routerName, query: menu.query }">
                            <el-badge :hidden="!menu.count" :value="menu.count" class="item">
                                {{menu.name}}
                            </el-badge>
                        </router-link>
                        <span class="el-icon-arrow-right" v-show="isCurrentMenu(menu)"></span>
                    </div>
                </li>
            </ul>
        </el-row>
    </div>
</template>
<script>
    import {mapActions, mapState} from 'vuex'
    export default {
        data() {
            return {
                msg: 'hello vue',
                route: '',
                project_id: 1,
                isShow: true,
                useFixed: false,
                valuenumber: '',
                newMenuList: ''
            }
        },
        created() {
            this.route = this.$route.name;
        },
        computed : {
            currentRoute() {
                return this.route;
            },
            ...mapState({
                menuList: state => state.menuList.menu_list,
                user_info: state => state.auth.userInfo,
                productx_id: state => state.change_id.productx_id
            }),
            changeIDs() {
                return this.$store.state.change_id.productx_id
            }
        },
        watch : {
            '$route' (to, from) {
                this.route = to.name;
                this.scrollToTop();
                this.$forceUpdate();
            },
            changeIDs(curVal, oldVal) {
                this.getReplace()
            }
        },
        methods : {
            ...mapActions(['renderMenus']),
            checkFixed() {
                var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                if (scrollTop < 230) {
                    this.useFixed = false;
                } else {
                    this.useFixed = true;
                }
            },
            scrollToTop() {
                // const sidebar = document.getElementById('hole-view');
                // sidebar.style.position = 'absolute';
                // sidebar.style.top = '290px';
            },
            isCurrentMenu(menu) {
                return menu.routerName === this.currentRoute;
            },
            getReplace() {
                this.setMenuList()
                setTimeout(() => {
                    this.$forceUpdate();
                }, 1000);
            },
            setMenuList() {
                PostData('product/getContainStates', { product_id: parseInt(getCookies("PRODUCTID")) }).then(r => {
                        if (r.res_code == 1) {
                            let showTabs = r.data.product_state == 4 ? [0, 1, 0, 0, 0] : [r.data.onlineFocus, 1, r.data.offlineFocus, r.data.evaluate_state, r.data.honour]
                            let d = this.menuList, catalogList = []
                            showTabs.map((t, i) => {
                                if(t) catalogList.push(d[i])
                            })
                            this.newMenuList = catalogList
                        }
                    })
                }
            },
            mounted() {
                var vm = this;
                window.onscroll = function () {
                    changePos();
                }
                this.getReplace()
                this.valuenumber = getCookies('user_id')
            }
        }
        function changePos() {
            var obj = document.getElementById('hole-view');
            if (!obj) {
                return;
            }
        }
</script>
<style lang="less">
    .sidebar-container {
        // position: absolute;
        // top: 290px;
        // overflow: hidden;
        width: 260px;
        background: #FFFFFF;
        box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
        &.useFixed {
            position: fixed;
        }
        .sidebar {
            width: 220px;
            margin: 0 auto;
            padding-top: 20px;
            padding-bottom: 30px;
            ul {
                margin: 0;
                padding: 0;
                list-style: none;
                li {
                    // width: 260px;
                    height: 65px;
                    line-height: 65px;
                    border-bottom: 1px dashed #333333;
                    margin-top: -1px;
                    position: relative;
                    outline: none;
                    a {
                        display: block;
                        text-decoration: none;
                        font-size: 18px;
                        letter-spacing: 1px;
                        color: #141111;
                        height: 100%;
                        cursor: default;
                        cursor: pointer;
                    }
                    
                    a:hover {
                        color: #3daaff;
                    }
                    .el-icon-arrow-right {
                        position: absolute;
                        right: 0;
                        top: 24px;
                        &::before {
                            color: #3daaff;
                        }
                    }
                }
            }
            .active {
                color: #3daaff;
            }
            .item {
                .el-badge__content {
                    right: 0;
                    top: 20px;
                }
            }
        }
    }
</style>