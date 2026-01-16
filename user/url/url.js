let env = process.env.NODE_ENV
const PRO_URL = '//api.9mededu.com/met'
const PORTAL_URL = '//api.9mededu.com/met2'
const TEST_URL = '//api.9mededu.com/met_test'
// const TEST_URL = '//api.9mededu.com/met2'

// const TEST_URL = 'http://192.168.1.4:5520/met_dev'

// const DEV_URL = '//api.9mededu.com/met2'
const DEV_URL = '//api.9mededu.com/met_test'
// const DEV_URL = 'http://192.168.1.4:5520/met_dev/'
// const DEV_URL = 'http://192.168.3.17:5520/met_test'

// const DEV_URL = 'http://192.168.1.4:5023/met2/'

console.log('=========',env)
export default env === 'production' ? PRO_URL : env === 'portal' ? PORTAL_URL : env === 'testing' ? TEST_URL : DEV_URL
