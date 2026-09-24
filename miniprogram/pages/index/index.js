const { envId, adminOpenId } = require("../../config");
const { getOpenId, isAdmin, isDevelop, formatDate } = require("../../utils/cloud");

Page({
  data: {
    ready: false,
    works: [],
    isAdmin: false,
    setupText: "",
    loadError: "",
  },

  onShow() {
    this.bootstrap();
  },

  onPullDownRefresh() {
    this.loadWorks().finally(() => wx.stopPullDownRefresh());
  },

  bootstrap() {
    if (!envId) {
      this.setData({
        ready: true,
        setupText: "在 miniprogram/config.js 填入云开发环境 ID",
        works: [],
      });
      return;
    }

    getOpenId()
      .then((openid) => {
        const admin = isAdmin(openid);
        let setupText = "";
        if (!adminOpenId) {
          setupText = `把这段 openid 填进 config.js 的 adminOpenId：\n${openid}`;
        }
        this.setData({ isAdmin: admin, setupText });
        return this.loadWorks();
      })
      .catch((err) => {
        this.setData({
          ready: true,
          loadError: "云函数 login 还不可用。请上传并部署 cloudfunctions/login",
        });
        console.error(err);
      });
  },

  loadWorks() {
    if (!adminOpenId && !isDevelop()) {
      this.setData({ ready: true, works: [] });
      return Promise.resolve();
    }
    const db = wx.cloud.database();
    let query = db.collection("works");
    if (adminOpenId) {
      query = query.where({ _openid: adminOpenId });
    }
    return query
      .limit(100)
      .get()
      .then((res) => {
        const works = (res.data || [])
          .map((item) => ({
            ...item,
            dateText: formatDate(item.createdAt),
            cover: (item.images && item.images[0]) || "",
          }))
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        this.setData({ works, ready: true, loadError: "" });
      })
      .catch((err) => {
        const missing = /not exist|DATABASE_COLLECTION_NOT_EXIST|Db or Table not exist/i.test(
          JSON.stringify(err)
        );
        this.setData({
          ready: true,
          works: [],
          loadError: missing
            ? "请在云开发数据库新建集合 works，权限选「所有用户可读，仅创建者可写」"
            : "作品加载失败",
        });
        console.error(err);
      });
  },

  openDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${encodeURIComponent(id)}`,
    });
  },

  openPublish() {
    wx.navigateTo({ url: "/pages/publish/publish" });
  },

  copyOpenId() {
    const text = this.data.setupText;
    const openid = text.split("\n").pop();
    if (!openid) return;
    wx.setClipboardData({ data: openid });
  },
});
