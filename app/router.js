'use strict';
module.exports = app => {
  const { router, controller } = app;
  router.get('home','/', controller.home.home); //主页
  router.get('login','/login', controller.home.login); //登录页
  router.get('/index', controller.home.index); //个人中心
  router.get('/register', controller.home.register); //注册页
  router.get('/test',controller.home.test);
  router.get('/onlineclass',controller.home.onlineclass);
  router.get('/classRoom',controller.home.classRoom);
  router.get('/course-detail',controller.home.videos);
  router.get('/newsDetial',controller.home.news);
  router.get('/newsDesc',controller.home.newsDesc);
  router.get('/payment',controller.home.payment);
  router.get('/classCollection',controller.home.classCollection);
  router.get("/public-payment-result",controller.home.PaymentResult);
  router.get('/replace-payment',controller.home.replacePayment);
  router.get('/aboutUs',controller.home.aboutUs);
  router.get('/privacyStatement',controller.home.privacyStatement);
  router.get('/classDetial',controller.home.classDetial);
  router.get('/liveClass',controller.home.liveClass);
  router.get('/liveSingleClass',controller.home.liveSingleClass);
  router.get('/myRetest',controller.home.myRetest);
  router.get('/404',controller.home.error404);
  router.get('/stop',controller.home.errorStop);
  router.get('/witness',controller.home.witnessAuthorization);
  router.post('/userlogin',controller.home.userlogin);
  router.post('/scanLoginSetCookie',controller.home.scanLoginSetCookie);
  router.post('/sendsms',controller.home.sendsms);
  router.post('/regist',controller.home.regist);
  router.post('/logout',controller.home.logout);
  router.post('/directRegistration', controller.home.directRegistration)
};
