function setLoginStatus(isLogin, username) {
    localStorage.setItem('isLogin', isLogin);
    localStorage.setItem('loginUser', username || '');
}

// 获取登录状态
function getLoginStatus() {
    return localStorage.getItem('isLogin') === 'true';
}

// 清除登录状态（退出登录用）
function clearLoginStatus() {
    localStorage.removeItem('isLogin');
    localStorage.removeItem('loginUser');
}

// 未登录拦截：如果未登录，自动跳回登录页
function checkLogin() {
    if (!getLoginStatus()) {
        window.location.href = 'login.html';
    }
}

// 获取当前登录用户名
function getLoginUser() {
    return localStorage.getItem('loginUser') || '';
}