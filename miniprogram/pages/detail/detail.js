const { getOpenId, isAdmin, formatDate } = require("../../utils/cloud");

Page({
  data: {
    work: null,
    dateText: "",
    current: 1,
    isAdmin: false,
    missing: false,
  },

  onLoad(options) {
    this.id = decodeURIComponent(options.id || "");
  },

  onShow() {
    if (!this.id) {
      this.setData({ missing: true });
      return;
    }
    Promise.all([this.loadWork(), getOpenId().catch(() => "")]).then(([, openid]) => {
      this.setData({ isAdmin: isAdmin(openid) });
    });
  },

  loadWork() {
    return wx.cloud
      .database()
      .collection("works")
      .doc(this.id)
      .get()
      .then((res) => {
        const work = res.data;
        wx.setNavigationBarTitle({ title: work.title || "作品" });
        this.setData({
          work,
          dateText: formatDate(work.createdAt),
          current: 1,
          missing: false,
        });
      })
      .catch((err) => {
        this.setData({ missing: true, work: null });
        console.error(err);
      });
  },

  onSlide(e) {
    this.setData({ current: e.detail.current + 1 });
  },

  editWork() {
    wx.navigateTo({
      url: `/pages/publish/publish?id=${encodeURIComponent(this.id)}`,
    });
  },

  deleteWork() {
    const images = (this.data.work && this.data.work.images) || [];
    wx.showModal({
      title: "删除这组作品",
      content: "图片会一并从云存储移除",
      confirmColor: "#c45c4a",
      success: (res) => {
        if (!res.confirm) return;
        wx.showLoading({ title: "删除中", mask: true });
        const db = wx.cloud.database();
        db.collection("works")
          .where({ _id: this.id, _openid: "{openid}" })
          .remove()
          .then(() => {
            if (!images.length) return null;
            return wx.cloud.deleteFile({ fileList: images });
          })
          .then(() => {
            wx.hideLoading();
            wx.navigateBack();
          })
          .catch((err) => {
            wx.hideLoading();
            wx.showToast({ title: "删除失败", icon: "none" });
            console.error(err);
          });
      },
    });
  },

  onShareAppMessage() {
    const work = this.data.work || {};
    return {
      title: work.title || "作品",
      path: `/pages/detail/detail?id=${encodeURIComponent(this.id)}`,
      imageUrl: (work.images && work.images[0]) || "",
    };
  },
});
