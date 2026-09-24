const { getOpenId, isAdmin } = require("../../utils/cloud");

const MAX_IMAGES = 9;

Page({
  data: {
    title: "",
    lens: "",
    description: "",
    photos: [],
    saving: false,
    blocked: false,
  },

  onLoad(options) {
    this.id = options.id ? decodeURIComponent(options.id) : "";
    if (this.id) {
      wx.setNavigationBarTitle({ title: "编辑作品" });
    }
    getOpenId()
      .then((openid) => {
        if (!isAdmin(openid)) {
          this.setData({ blocked: true });
          return;
        }
        if (this.id) this.loadWork();
      })
      .catch(() => {
        this.setData({ blocked: true });
      });
  },

  loadWork() {
    wx.cloud
      .database()
      .collection("works")
      .doc(this.id)
      .get()
      .then((res) => {
        const work = res.data;
        this.setData({
          title: work.title || "",
          lens: work.lens || "",
          description: work.description || "",
          photos: (work.images || []).map((fileID) => ({ fileID, src: fileID })),
        });
      })
      .catch((err) => {
        wx.showToast({ title: "读取失败", icon: "none" });
        console.error(err);
      });
  },

  onTitle(e) {
    this.setData({ title: e.detail.value });
  },

  onLens(e) {
    this.setData({ lens: e.detail.value });
  },

  onDescription(e) {
    this.setData({ description: e.detail.value });
  },

  chooseImages() {
    const remain = MAX_IMAGES - this.data.photos.length;
    if (remain <= 0) {
      wx.showToast({ title: "最多 9 张", icon: "none" });
      return;
    }
    wx.chooseMedia({
      count: remain,
      mediaType: ["image"],
      sizeType: ["compressed"],
      sourceType: ["album", "camera"],
      success: async (res) => {
        wx.showLoading({ title: "处理图片", mask: true });
        const next = this.data.photos.slice();
        for (const file of res.tempFiles) {
          const src = await this.compress(file.tempFilePath);
          next.push({ src, tempPath: src });
        }
        wx.hideLoading();
        this.setData({ photos: next });
      },
    });
  },

  compress(filePath) {
    return new Promise((resolve) => {
      wx.compressImage({
        src: filePath,
        quality: 80,
        compressedWidth: 1920,
        success: (res) => resolve(res.tempFilePath),
        fail: () => resolve(filePath),
      });
    });
  },

  removePhoto(e) {
    const { index } = e.currentTarget.dataset;
    const photos = this.data.photos.slice();
    photos.splice(index, 1);
    this.setData({ photos });
  },

  async submit() {
    if (this.data.saving) return;
    const title = this.data.title.trim();
    if (!title) {
      wx.showToast({ title: "先写标题", icon: "none" });
      return;
    }
    if (!this.data.photos.length) {
      wx.showToast({ title: "至少一张图", icon: "none" });
      return;
    }

    this.setData({ saving: true });
    wx.showLoading({ title: "上传中", mask: true });
    try {
      const previous = this.id ? await this.fetchImages() : [];
      const images = await this.uploadAll(this.data.photos);
      await this.saveRecord(title, images);
      const removed = previous.filter((fileID) => images.indexOf(fileID) === -1);
      if (removed.length) {
        await wx.cloud.deleteFile({ fileList: removed }).catch((err) => console.error(err));
      }
      wx.hideLoading();
      wx.navigateBack();
    } catch (err) {
      wx.hideLoading();
      wx.showToast({ title: "发布失败", icon: "none" });
      console.error(err);
    } finally {
      this.setData({ saving: false });
    }
  },

  fetchImages() {
    return wx.cloud
      .database()
      .collection("works")
      .doc(this.id)
      .get()
      .then((res) => res.data.images || []);
  },

  async uploadAll(photos) {
    const images = [];
    for (let i = 0; i < photos.length; i += 1) {
      const photo = photos[i];
      wx.showLoading({ title: `上传 ${i + 1}/${photos.length}`, mask: true });
      if (photo.fileID) {
        images.push(photo.fileID);
        continue;
      }
      const uploaded = await wx.cloud.uploadFile({
        cloudPath: `works/${Date.now()}-${i}.jpg`,
        filePath: photo.tempPath,
      });
      images.push(uploaded.fileID);
    }
    return images;
  },

  saveRecord(title, images) {
    const db = wx.cloud.database();
    const data = {
      title,
      lens: this.data.lens.trim(),
      description: this.data.description.trim(),
      images,
    };
    if (!this.id) {
      data.createdAt = db.serverDate();
      return db.collection("works").add({ data });
    }
    return db
      .collection("works")
      .where({ _id: this.id, _openid: "{openid}" })
      .update({ data });
  },
});
