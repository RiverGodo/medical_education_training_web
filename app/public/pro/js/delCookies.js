var delCookies = function () {
    var cookies = document.cookie.split(";");
    for (var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i];
        var eqPos = cookie.indexOf("=");
        var name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    }
    if (cookies.length > 0) {
        for (var p = 0; p < cookies.length; p++) {
            var cookie2 = cookies[p];
            var eqPos2 = cookie2.indexOf("=");
            var name2 = eqPos2 > -1 ? cookie2.substr(0, eqPos2) : cookie2;
            var domain2 = location.host.substr(location.host.indexOf('.'));
            document.cookie2 = name2 + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + domain2;
        }
    }
};