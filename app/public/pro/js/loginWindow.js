var countdowns = 60;
function closeWindow(typess) {
    console.log(typess,'KMK', sub)
    if (typess == 0) {
        document.getElementById("winws").style.display = "none";
    }else{
        document.getElementById("winws").style.display = "block";
        if(sub == 'z2yy') {
            document.getElementById("input_sms").style.display = "flex";
            document.getElementById("input_pass").style.display = "none";
            document.getElementById("window_end").style.display = "none";
        }
        else winSmslogin(0)
    }
}
function changeWintabs(types4) {
    if (types4 == 1) {
        document.getElementsByClassName("tab_login")[0].style.borderBottom = "2px solid #239EFF";
        document.getElementsByClassName("tab_register")[0].style.borderBottom = "1px solid #dddddd";
        document.getElementById("logins2").style.color = "#B4B4B4";
        document.getElementById("logins1").style.color = "#333333";
        document.getElementById("winbtn3").style.display = "none";
        document.getElementById("winbtn1").style.display = "block";
        document.getElementById("winpass1").style.display = "none";
        document.getElementById("winpass2").style.display = "block";
        document.getElementById("winSmslog").style.display = "block";
        document.getElementById("winPasslog").style.display = "none";
        if(sub == 'z2yy') {
            document.getElementById("input_sms").style.display = "flex";
            document.getElementById("input_pass").style.display = "none";
            document.getElementById("window_end").style.display = "none";
        }else {
            document.getElementById("input_sms").style.display = "none";
            document.getElementById("input_pass").style.display = "flex";
            document.getElementById("window_end").style.display = "flex";
        }
    }else{
        document.getElementsByClassName("tab_register")[0].style.borderBottom = "2px solid #239EFF";
        document.getElementsByClassName("tab_login")[0].style.borderBottom = "1px solid #dddddd";
        document.getElementById("logins1").style.color = "#B4B4B4";
        document.getElementById("logins2").style.color = "#333333";
        document.getElementById("window_end").style.display = "none";
        document.getElementById("winbtn1").style.display = "none";
        document.getElementById("winbtn3").style.display = "block";
        document.getElementById("input_sms").style.display = "flex";
        document.getElementById("winpass2").style.display = "none";
        document.getElementById("winpass1").style.display = "block";
        if(sub == 'z2yy') {
            document.getElementById("input_pass").style.display = "none";
        }else {
            document.getElementById("input_pass").style.display = "flex";
        }
    }
}
function winSmslogin(types2) {
    countdowns = 0;
    if (types2 == 1) {
        document.getElementById("input_sms").style.display = "flex";
        document.getElementById("winSmslog").style.display = "none";
        document.getElementById("winPasslog").style.display = "block";
        document.getElementById("input_pass").style.display = "none";
    }else{
        document.getElementById("input_sms").style.display = "none";
        document.getElementById("winSmslog").style.display = "block";
        document.getElementById("winPasslog").style.display = "none";
        document.getElementById("input_pass").style.display = "flex";
    }
}
function fogetPass(types3) {
    countdowns = 0;
    if (types3 == 1) {
        document.getElementById("window_tab").style.display = "none";
        document.getElementById("window_find").style.display = "block";
        document.getElementById("winbtn2").style.display = "block";
        document.getElementById("winbtn1").style.display = "none";
        document.getElementById("window_end").style.display = "none";
        document.getElementById("back_login").style.display = "block";
        document.getElementById("input_sms").style.display = "flex";
        document.getElementById("winpass2").style.display = "none";
        document.getElementById("winpass1").style.display = "block";
        document.getElementById("input_pass").style.display = "flex";
    }else{
        document.getElementById("window_tab").style.display = "flex";
        document.getElementById("window_find").style.display = "none";
        document.getElementById("winbtn2").style.display = "none";
        document.getElementById("winbtn1").style.display = "block";
        document.getElementById("window_end").style.display = "flex";
        document.getElementById("back_login").style.display = "none";
        document.getElementById("input_sms").style.display = "none";
        document.getElementById("winpass1").style.display = "none";
        document.getElementById("winpass2").style.display = "block";
        document.getElementById("winSmslog").style.display = "block";
        document.getElementById("winPasslog").style.display = "none";
    }
}

function setcookieWin() {
    document.getElementById("winws").style.display = "none";
    //账号密码登录
    var logtype = document.getElementById("input_pass");
    if (logtype.style.display == 'flex') {
        var user = document.getElementById("usnWin");
        var pwd = document.getElementById("winpass2");
        //发送登录请求
        if (user.value.length > 0) {
            if (user.value.trim().length != 11) {
                alert('请输入11位手机号', '提示', {
                    confirmButtonText: '确定',
                    callback: function (action) {}
                });
                return false;
            }
        } else {
            alert('请输入手机号!', '提示', {
                confirmButtonText: '确定',
                callback: function (action) {}
            });
            return false;
        }
        if (pwd.value.length > 0) {
            var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);
            if (pwd.value.length < 6 || pwd.value.length > 19) {
                alert('密码长度必须为6-19位', '提示', {
                    confirmButtonText: '确定',
                    callback: function (action) {}
                });
                return false;
            }

            if (!reg2.test(pwd.value)) {
                alert('密码中只能包含英文字母，数字，下划线', '提示', {
                    confirmButtonText: '确定',
                    callback: function (action) {}
                });
                return false;
            }
        } else {
            alert('请输入密码!', '提示', {
                confirmButtonText: '确定',
                callback: function (action) {}
            });
            return false;
        }
        axios.post('/userlogin',{
            username: user.value,
            password: pwd.value,
            type:1
        }).then(function (res) {
            if(res.data.res_code === 1){
                localStorage.setItem("nick_name",res.data.nick_name);
                window.location.href = "/";
            }else{
                alert(res.data.msg);
                pwd.value = "";
            }
        }).catch(function(error) { 
            console.log(error); 
        });  
    }else{
        //验证码登录
        var user2 = document.getElementById("usnWin");
        var sms2 = document.getElementById("smsWin");
        //发送登录请求
        if (user2.value.length > 0) {
            if (user2.value.trim().length != 11) {
                alert('请输入11位手机号', '提示', {
                    confirmButtonText: '确定',
                    callback: function (action) {}
                });
                return false;
            }
        } else {
            alert('请输入手机号!', '提示', {
                confirmButtonText: '确定',
                callback: function (action) {}
            });
            return false;
        }
        if (sms2.value.length > 0) {
            var reg1 = new RegExp(/^[a-zA-Z0-9_]*$/);
            if (sms2.value.length != 6) {
                alert('请输入正确的验证码', '提示', {
                    confirmButtonText: '确定',
                    callback: function (action) {}
                });
                return false;
            }
        } else {
            alert('请输入验证码!', '提示', {
                confirmButtonText: '确定',
                callback: function (action) {}
            });
            return false;
        }
        axios.post('/userlogin',{
            username: user2.value,
            password: sms2.value,
            type:2
        }).then(function (res) {
            if(res.data.res_code === 1){
                localStorage.setItem("nick_name",res.data.nick_name);
                window.location.href = "/";
            }else{
                alert(res.data.msg);
                sms2.value = "";
            }
        }).catch(function(error) { 
            console.log(error); 
        });  
    }
}

function sendsms3(pid) {
    var phoneId = pid ? pid : "usnWin"
    var user3 = document.getElementById(phoneId);
    var sendsmsWin = document.getElementById("sendsmsWin");
    var sendsmsWin2 = document.getElementById("sendsmsWin2");
    console.log(user3,'user3', pid)
    if (user3.value.length > 0) {
        if (user3.value.trim().length != 11) {
            alert('请输入11位手机号', '提示', { confirmButtonText: '确定' });
            return false;
        }
    } else {
        alert('请输入手机号!', '提示', { confirmButtonText: '确定' });
        return false;
    }
    if (countdowns == 0) {
        user3.removeAttribute("disabled");
        user3.style.cursor = "pointer";
        sendsmsWin.style.color = "#239bf9";
        sendsmsWin.style.cursor = "pointer";
        sendsmsWin.style.display = "block";
        sendsmsWin2.style.display = "none";
        countdowns = 60;
    } else {
        if (countdowns == 60) {
            issendsmswin(pid);
            sendsmsWin2.style.color = "#bbbbbb";
            sendsmsWin2.style.cursor = "no-drop";
            user3.style.cursor = "no-drop";
            user3.setAttribute("disabled", "disabled");
        }
        sendsmsWin.style.display = "none";
        sendsmsWin2.style.display = "block";
        sendsmsWin2.innerHTML = "已发送(" + countdowns + "s)";
        countdowns--;
        setTimeout(function () {
            sendsms3(pid);
        }, 1000);
    }
}

function issendsmswin(pid) {
    var user4 = document.getElementById(pid);
    if (document.getElementById("winbtn1").style.display == "block") {
        var smstype = 2
    }else if(document.getElementById("winbtn3").style.display == "block"){
        var smstype = 1
    }else if(document.getElementById("winbtn2").style.display == "block"){
        var smstype = 3
    }
    axios.post(apiurl+"/user/sendSms", {
        phone: user4.value,
        type:smstype
    }).then(function (res) {
        if (res.data.res_code == 1) {
            console.log(res); 
        }else{
            user4.removeAttribute("disabled");
            user4.style.cursor = "pointer";
            alert(res.data.msg);
        }
    });
}
function beforeSubmitWin(types5) {
    document.getElementById("winws").style.display = "none";
    var user5 = document.getElementById("usnWin");
    var pwd5 = document.getElementById("winpass1");
    var smswin = document.getElementById("smsWin");
    if (user5.value.length > 0) {
        if (user5.value.trim().length != 11) {
            alert('请输入11位手机号', '提示', { confirmButtonText: '确定' });
            return false;
        }
    } else {
        alert('请输入手机号!', '提示', { confirmButtonText: '确定' });
        return false;
    }
    if(sub == 'z2yy'){
        let da = {
            phone: user5.value,
            sms: smswin.value,
            organization_id: +localStorage.getItem('MechanismIds'),
            from: 'web',
            nickname: '九划学生' + new Date().getTime()
        }
        axios.post(apiurl+'/user/loginAppSms', da).then(r => {
            axios.post('/directRegistration',r.data).then(res => {
                if(res.data.res_code === 1){
                    localStorage.setItem("nick_name",res.data.nick_name);
                    window.location.href = "/";
                }else{
                    alert(res.data.msg);
                }
            })
        })
    }else{
        if (pwd5.value.length > 0) {
            var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);
            if (pwd5.value.length < 6 || pwd5.value.length > 12) {
                alert('密码长度必须为6-12位', '提示', { confirmButtonText: '确定' });
                return false;
            }
    
            if (!reg2.test(pwd5.value)) {
                alert('密码中只能包含英文字母，数字', '提示', { confirmButtonText: '确定' });
                return false;
            }
        } else {
            alert('请输入密码!', '提示', { confirmButtonText: '确定' });
            return false;
        }
        if (types5 == 0) {
            axios.post(apiurl+'/user/regist', {
                phone: user5.value,
                password: pwd5.value,
                repwd: pwd5.value,
                organization_id: +localStorage.getItem('MechanismIds'),
                sms_code: smswin.value,
                from: 'web',
            }).then(function (res) {
                if (res.data.res_code == 1) {
                    axios.post('/userlogin',{
                        username: user5.value,
                        password: pwd5.value,
                        type:1
                    }).then(function (res) {
                        if(res.data.res_code === 1){
                            localStorage.setItem("nick_name",res.data.nick_name);
                            window.location.href = "/";
                        }else{
                            alert(res.data.msg);
                            pwd5.value = "";
                        }
                    }).catch(function(error) { 
                        console.log(error); 
                    });  
                } else {
                    alert(res.data.msg);
                }
            })
            .catch(function (error) {
                console.log(error);
            }); 
        }else{
            axios.post(apiurl+'/user/retrievePassword', {
                password: pwd5.value,
                sms_code: smswin.value,
                phone: user5.value,
            }).then(function (res) {
                if (res.data.res_code == 1) {
                    axios.post('/userlogin',{
                        username: user5.value,
                        password: pwd5.value,
                        type:1
                    }).then(function (res) {
                        if(res.data.res_code === 1){
                            localStorage.setItem("nick_name",res.data.nick_name);
                            window.location.href = "/";
                        }else{
                            alert(res.data.msg);
                            pwd5.value = "";
                        }
                    }).catch(function(error) { 
                        console.log(error); 
                    });  
                } else {
                    alert(res.data.msg);
                }
            })
            .catch(function (error) {
                console.log(error);
            }); 
        }
    }
}