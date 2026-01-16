/**
 * @function getYears
 * @return {number} years.value
 * @return {string} years.label
 */
function getYears() {
  var y = new Date();
  var years = [];
  for (var i = 1950; i <= y.getFullYear(); i++) {
    years.unshift({
      value: i,
      label: i + '年'
    })
  }
  return years;
}
/**
 * @function getMonths
 * @return {number} list.value
 * @return {string} list.label
 */
function getMonths() {
  var y = new Date();
  var list = [];
  for (var i = 1; i <= 12; i++) {
    list.push({
      value: i,
      label: i + '月'
    })
  }
  return list;
}

export const years = getYears();
export const months = getMonths();

let env = process.env.NODE_ENV

export const ossHost = env === 'development' ? 'http://sfile.9mededu.com/' : 'http://jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/';

export const testUrl = ''
