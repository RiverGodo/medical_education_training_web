import * as types from '../types';
const state = {
    menu_list: [ // 我的培训菜单
        {
            menu_id: 2,
            name: '在线直播',
            routerName: "discuss",
            count: 0
        },
        {
            menu_id: 1,
            name: "线上培训",
            routerName: "course",
            query: {
                belong: 'online'
            },
            count: 0
        }, 
        {
            menu_id: 3,
            name: '线下培训',
            routerName: "taskAndHomework",
            query: {
                belong: 'underline'
            },
            count: 0
        },   
        {
            menu_id: 4,
            name: '培训评价',
            routerName: "trainingScore",
            count: 0
        },
        {
            menu_id: 5,
            name: '荣誉证书',
            routerName: "score"
        }
    ],
    menu_list_personal: [ // 个人中心菜单
        {
            name: "我的资料",
            routerName: "personal-info"
        }, 
        {
            name: "我的订单",
            routerName:"my-orders"
        },
        {
            name: '我的兑换',
            routerName: "redemption-code",
        }
    ]
};
const actions = {
    renderMenus({ commit }, payload) {
        commit(types.REDNER_MENU_LIST, payload);
    }
};
const mutations = {
    [types.REDNER_MENU_LIST](state, payload) {
        for (let i = 0; i < state.menu_list.length; i++) {
            if (state.menu_list[i].menu_id == 1) {
                state.menu_list[i].count = payload.data.data.curriculum_online_uncheck
            }
            if (state.menu_list[i].menu_id == 3) {
                state.menu_list[i].count = payload.data.data.curriculum_underline_uncheck
            }
            if (state.menu_list[i].menu_id == 4) {
                state.menu_list[i].count = payload.data.data.product_uncheck
            }
            if (state.menu_list[i].menu_id == 2) {
                state.menu_list[i].count = payload.data.data.curriculum_live_uncheck
            }
        }
        state.menu_list = state.menu_list;
    }
};
export default {
    state,
    actions,
    mutations
}