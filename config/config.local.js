'use strict';
var path = require("path")
module.exports =  {
  cookiesDomain: 'localhost',
  HOST: "http://localhost:8020",
  logger:{
      level: 'DEBUG',
  },
  static:{
      prefix:"/",
      dir: path.join(__dirname,"../app/public/pro")
  }
};