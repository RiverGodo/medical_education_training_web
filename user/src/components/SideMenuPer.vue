
<template>
    <div class='sidebar-container' id='hole-view'>
        <el-row class="sidebar">
            <ul>
                <li :key="index" v-for="(menu, index) in menuListPersonal">
                    <div class="hoverblue" @click="handleClick(currentRoute)">
                        <router-link :class="{'active': isCurrentMenu(menu)}" :to="{ name: menu.routerName, query: menu.query }">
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
    import { mapActions, mapState } from 'vuex'
    export default {
        data() {
            return {
                msg: 'hello vue',
                route: '',
                project_id: 1,
                isShow: true,
                useFixed: false,
            }
        },
        created() {
            this.route = this.$route.name;
        },
        computed: {
            currentRoute() {
                return this.route;
            },
            messageUnreadCount() {
                return this.$store.getters.unreadNum;
            },
            ...mapState({
                menuListPersonal: state => state.menuList.menu_list_personal
            })
        },
        watch: {
            '$route'(to, from) {
                this.route = to.name;
                this.scrollToTop();
            },
            messageUnreadCount(v){
                this.renderMenus({menu_id: 7, val: v});
            }
        },
        methods: {
            ...mapActions([
                'renderMenus',
            ]),
            handleClick(c) {
                if(c == 'message') this.renderMenus({menu_id: 7, val: 0});
            },
            checkFixed() {
                var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                if (scrollTop < 230) {
                    this.useFixed = false;
                } else {
                    this.useFixed = true;
                }
            },
            scrollToTop() {
                const sidebar = document.getElementById('hole-view');
                sidebar.style.position = 'absolute';
                sidebar.style.top = '0px';
            },
            isCurrentMenu(menu) {
                return menu.routerName === this.currentRoute;
            }
        },
        mounted() {
            this.scrollToTop();
        }
    }
    function changePos() {
        var obj = document.getElementById('hole-view');
        if (!obj) {
            return;
        }
        var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (scrollTop < 230) {
            obj.style.position = 'absolute';
            obj.style.top = '0px';
        } else {
            obj.style.position = 'fixed';
            obj.style.top = '60px';
        }
    }
</script>
<style lang="less">
    .sidebar-container {
        // position: absolute;
        // top: 0px;
        // overflow: hidden;
        &.useFixed {
            position: fixed;
        }
        .sidebar {
            width: 220px;
            margin: 0 auto;
            padding-top: 20px;
            padding-bottom: 30px;
            ul {
                margin: 0px;
                padding: 0px;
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
                    a:hover{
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
                    right: 0px;
                    top: 20px;
                }
            }
        }
    }
</style>