App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用支持云开发的微信基础库');
      return;
    }
    // 在微信开发者工具的云开发控制台创建环境后，替换为你的环境 ID。
    wx.cloud.init({ env: '请替换为你的云开发环境ID', traceUser: true });
  }
});
