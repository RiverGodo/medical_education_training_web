let getDomain = (ctx) => {
  if(ctx.request.header.host.indexOf('learn.alliancebrh.com') === 0) return 'alliancebrh'
  if(ctx.request.header.host.indexOf('learn2.alliancebrh.com') === 0) return 'hc'
  let subDomain = ctx.request.header.host.split('.')
  return (subDomain[0] == 'localhost:3001' || subDomain[0] == '192') ? 'z2yy' : subDomain[0]
}
module.exports = options => {
  return async function gzip(ctx, next) {
    let domain = await getDomain(ctx)
    if(ctx.request.url != '/stop'&&ctx.request.url != '/404'){
      let getMechanismData = await ctx.service.api.curlPost("user/getDomainInfo", { domain })
      if(getMechanismData.res_code === -11){
        let env = ctx.app.env
        await ctx.render('error/stop-error', { env })
      }else{
        await next();
      }
    }else  await next();
  };
};