'use strict';

// had enabled by egg
// exports.static = true;
exports.security = {
    xframe: {
        enable: false,
    },
};
exports.ejs = {
    enable: true,
    package: 'egg-view-ejs',
};