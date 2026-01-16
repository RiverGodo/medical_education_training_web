import api from './config'
/**
 * 获取OSS签名
 * 
 * @function getSign
 * @param  {string} content_type {上传的文件类型}
 * @param  {string} date         {转换后的中国标准时间}
 * @param  {string} bucket       {设备类型，(jhyl-static-file)}
 * @param  {string} dir          {页面名称}
 * @param  {string} filename     {上传的文件名}
 * @param  {string} type         {上传的类型，(put|post|get)}
 */
export function getSign(content_type, date, bucket, dir, filename, type) {
  return api.post('upload/get_sign', {
    content_type: content_type,
    date: date,
    bucket: bucket,
    dir: dir,
    filename: filename,
    type: type,
    token: getCookies("met_web_token")
  });
}
