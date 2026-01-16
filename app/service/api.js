const Service = require('egg').Service;
class ApiService extends Service {
    async curlPost(curl, param) {
        let res_param = {}; //默认配置
        const { ctx } = this;
        const DATA = {
            method: 'POST',
            contentType: 'json',
            data: param,
            dataType: 'json',
            timeout: 100000,
        }
        try {
            const { env } = this.app.config
            const local = '//api.9mededu.com/met2/'
            // const local = '//api.9mededu.com/met_test/'
            // const local = 'http://192.168.1.4:5520/met_dev/'
            // const local = 'http://192.168.1.4:5023/met2/'
            const OBJ_URL = {
                prod: '//api.9mededu.com/met/',
                portal: '//api.9mededu.com/met2/',
                test: '//api.9mededu.com/met_test/',
                local
            }
            const result = await ctx.curl(OBJ_URL[env] + curl, DATA);
            if (result.status == 200) res_param = result.data;
        } catch (err) {
            console.log(err);
        }
        return res_param
    }
}
module.exports = ApiService;
