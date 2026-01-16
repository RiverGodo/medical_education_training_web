export default () => {
    if(window.location.href.includes('learn.alliancebrh.com')) return 'alliancebrh'
    if(window.location.href.includes('learn2.alliancebrh.com')) return 'hc'
    let subdomain = window.location.href.split('.')
    let sub = subdomain&&subdomain[0].split('//')[1]
    return (sub.includes('localhost') || sub.includes('192')) ? 'z2yy' : sub
}