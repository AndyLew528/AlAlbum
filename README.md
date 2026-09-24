# ALAlbum

个人作品小程序。访客看图，管理员发布。

1. 在 `miniprogram/config.js` 填写云开发环境 ID。
2. 开发者工具里上传并部署 `cloudfunctions/login`（云端安装依赖）。
3. 云数据库新建集合 `works`，权限选「所有用户可读，仅创建者可写」。
4. 开发版首页会显示 openid，填进 `adminOpenId` 后重新编译。之后只有这个微信能看到「发布」。
