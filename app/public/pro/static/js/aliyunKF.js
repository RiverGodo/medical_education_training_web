/**
 * portal-guide
 * @version 1.0.0
 */
(function () {
    function t() {
        if (document.currentScript) {
            return document.currentScript
        }
        var t = document.getElementsByTagName("script");
        for (var e = 0, n; n = t[e++];) {
            if (n.getAttribute("tntInstId") && n.getAttribute("chat_url")) {
                return n
            }
        }
    }

    function e(t, e, n, o) {
        var i = window.screenLeft != undefined ? window.screenLeft : screen.left;
        var r = window.screenTop != undefined ? window.screenTop : screen.top;
        width = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
        height = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;
        var c = Math.abs(width / 2 - n / 2) + i;
        var l = Math.abs(height / 2 - o / 2) + r;
        var s = window.open(t, e, "toolbar=no, menubar=no, titlebar=no, scrollbars=yes, location=no, status=no, width=" + n + ", height=" + o + ", top=" + l + ", left=" + c);
        if (window.focus) {
            s.focus()
        }
    }
    if (!window.console) {
        window.console = function () {}
    }

    function n(t, e, n) {
        if (t.addEventListener) {
            t.addEventListener(e, n, false)
        } else if (t.attachEvent) {
            t.attachEvent("on" + e, n)
        } else {
            t["on" + e] = n
        }
    }

    function o(t) {
        if (t.preventDefault) {
            t.preventDefault()
        }
        if (t.stopPropagation) {
            t.stopPropagation()
        }
    }
    var i = t();
    var r = i.getAttribute("logo_src");
    var c = i.getAttribute("logo_position");
    var l = i.getAttribute("tntInstId");
    var s = i.getAttribute("chat_url");
    var a = {
        rt: {
            right: "5px",
            top: "20px"
        },
        rm: {
            right: "5px",
            top: "50%"
        },
        rb: {
            right: "5px",
            bottom: "5px"
        },
        lt: {
            left: "5px",
            top: "20px"
        },
        lm: {
            left: "5px",
            top: "50%"
        },
        lb: {
            left: "5px",
            bottom: "5px"
        }
    };
    r = r || "https://i.alipayobjects.com/e/201401/1tdi7nR70h.png";
    if (!l) {
        console.log("fccschat portal error : invalid tntInstId !")
    }
    if (c in a) {
        a = a[c]
    } else {
        console.log("fccschat portal error : invalid logo_position, default to rt .");
        a = a.rm
    }
    var u = document.createElement("div");
    var d = document.createElement("div");
    d.style.cssText = "position: absolute; right: 5px; top: -12px; font-size: 14px; background: #eee; padding: 1px 2px; border-radius: 3px; font-family: simsun; line-height: normal; color: #AC593F";
    d.innerHTML = "x";
    d.onclick = function () {
        u.style.display = "none"
    };
    d.onmousedown = function (e) {
        e.preventDefault();
        e.stopPropagation();
    };
    var f = new Image;
    f.src = r;
    f.onload = function () {
        u.appendChild(d);
        u.appendChild(f);
        u.style.cssText = "position:fixed;_position:absolute;cursor:pointer;z-index:99999;";
        u.setAttribute("draggable", true);
        for (var t in a) {
            u.style[t] = a[t]
        }
        y(u);
        document.body.appendChild(u)
    };
    f.onerror = function () {
        console.log("fccschat portal error : invalid logo_src, the portal will hide .")
    };
    var p = false,
        h, m, g;

    function v(t) {
        g = {
            x: t.offsetX ? t.offsetX : t.layerX,
            y: t.offsetY ? t.offsetY : t.layerY
        };
        p = true;
        m = 0;
        o(t);
        return false
    }

    function w(t) {
        console.log("startTouch", t);
        g = {
            x: t.touches[0].clientX - t.target.x,
            y: t.touches[0].clientY - t.target.y
        };
        p = true;
        m = 0;
        o(t);
        return false
    }

    function x(t) {
        p = false;
        o(t);
        return false
    }

    function b(t) {
        p = false;
        o(t);
        if (m < 10) {
            A()
        }
        return false
    }

    function y(t) {
        n(t, "mousedown", v);
        n(t, "touchstart", w);
        n(document, "mousemove", E(t));
        n(document, "touchmove", I(t));
        n(t, "mouseup", x);
        n(t, "touchend", x);
        n(f, "mouseup", b);
        n(f, "touchend", b)
    }

    function E(t) {
        return function (e) {
            if (p) {
                t.style.right = "auto";
                t.style.bottom = "auto";
                t.style.left = e.clientX - g.x + "px";
                t.style.top = e.clientY - g.y + "px";
                m++;
                o(e);
                return false
            }
        }
    }

    function I(t) {
        return function (e) {
            if (p) {
                t.style.right = "auto";
                t.style.bottom = "auto";
                t.style.left = e.touches[0].clientX - g.x + "px";
                t.style.top = e.touches[0].clientY - g.y + "px";
                m++;
                o(e);
                return false
            }
        }
    }

    function A() {
        e(s + "?tntInstId=" + l, "鍦ㄧ嚎鍔╂墜", 1e3, 600)
    }
})();