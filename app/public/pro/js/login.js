
function setcookie(types) {
    if (types == 1) {
        var user = document.getElementById("usn");
        var pwd = document.getElementById("pwd");
        //发送登录请求
        if (user.value.length > 0) {
            if (user.value.trim().length != 11) {
                alert('请输入11位手机号', '提示', { confirmButtonText: '确定' });
                return false;
            }
        } else {
            alert('请输入手机号!', '提示', { confirmButtonText: '确定' });
            return false;
        }
        if (pwd.value.length > 0) {
            var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);
            if (pwd.value.length < 6 || pwd.value.length > 19) {
                alert('密码长度必须为6-19位', '提示', { confirmButtonText: '确定' });
                return false;
            }

            if (!reg2.test(pwd.value)) {
                alert('密码中只能包含英文字母，数字，下划线', '提示', { confirmButtonText: '确定' });
                return false;
            }
        } else {
            alert('请输入密码!', '提示', { confirmButtonText: '确定' });
            return false;
        }
        axios.post('/userlogin',{
            username: user.value,
            password: pwd.value,
            type:1
        }).then(function (res) {
            setCookies('indexbtn',2)
            if(res.data.res_code === 1){
                localStorage.setItem("nick_name",res.data.nick_name);
                window.location.href = "/";
            }else{
                setCookies('indexbtn',1)
                alert(res.data.msg);
                pwd.value = "";
            }
        }).catch(function(error) { 
            console.log(error); 
        });  
    }else{
        var user2 = document.getElementById("usn2");
        var sms2 = document.getElementById("sms");
        //发送登录请求
        if (user2.value.length > 0) {
            if (user2.value.trim().length != 11) {
                alert('请输入11位手机号', '提示', { confirmButtonText: '确定' });
                return false;
            }
        } else {
            alert('请输入手机号!', '提示', { confirmButtonText: '确定' });
            return false;
        }
        if (sms2.value.length > 0) {
            if (sms2.value.length != 6) {
                alert('请输入正确的验证码', '提示', { confirmButtonText: '确定' });
                return false;
            }
        } else {
            alert('请输入验证码!', '提示', { confirmButtonText: '确定' });
            return false;
        }
        axios.post('/userlogin',{
            username: user2.value,
            password: sms2.value,
            type:2
        }).then(function (res) {
            setCookies('indexbtn',2)
            if(res.data.res_code === 1){
                let loginMainView = document.getElementsByClassName('login-main')
                if(loginMainView&&loginMainView.length>0) loginMainView[0].style.display = 'none'
                localStorage.setItem("nick_name",res.data.nick_name);
                window.location.href = "/";
            }else{
                alert(res.data.msg);
                setCookies('indexbtn',1)
                sms2.value = "";
            }
        }).catch(function(error) { 
            console.log(error); 
        });  
    }
}
    
