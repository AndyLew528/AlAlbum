const { adminOpenId } = require("../config");

function isDevelop() {
  try {
    return wx.getAccountInfoSync().miniProgram.envVersion === "develop";
  } catch (err) {
    return false;
  }
}

function getOpenId() {
  const app = getApp();
  if (app.globalData.openid) {
    return Promise.resolve(app.globalData.openid);
  }
  return wx.cloud
    .callFunction({ name: "login" })
    .then((res) => {
      const openid = (res.result && res.result.openid) || "";
      app.globalData.openid = openid;
      return openid;
    });
}

function isAdmin(openid) {
  if (!adminOpenId) return isDevelop();
  return openid === adminOpenId;
}

function formatDate(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}.${month}.${day}`;
}

module.exports = {
  adminOpenId,
  isDevelop,
  getOpenId,
  isAdmin,
  formatDate,
};
