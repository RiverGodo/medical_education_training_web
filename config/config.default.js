
'use strict';

var path = require("path")
module.exports = {
  // use for cookie sign key, should change to your own and keep security
  notfound: { // 处理404
    pageUrl: '/',
  },
  keys: 'met_web_030342034',
  tokenName: 'met_web_token',
  middleware: [ 'gzip' ],
  security: {
    csrf: {
      enable: false,
    },
  },
  logger: {
    dir: path.join(__dirname, "../logs"),
    appLogName: 'met_web.log',
  },
  view: {
    defaultViewEngine: 'ejs',
    ejs: {
      cache: true,
    },
    mapping: {
      '.html': 'ejs'
    },
  },
};



