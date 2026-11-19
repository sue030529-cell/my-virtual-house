Page({
  data: { name: '', room: '', place: '', saving: false },
  onName(e) { this.setData({ name: e.detail.value }); },
  onRoom(e) { this.setData({ room: e.detail.value }); },
  onPlace(e) { this.setData({ place: e.detail.value }); },
  async save() {
    const { name, room, place } = this.data;
    if (!name.trim() || !room.trim() || !place.trim()) {
      wx.showToast({ title: '请填写物品名称、房间和位置', icon: 'none' }); return;
    }
    this.setData({ saving: true });
    try {
      await wx.cloud.callFunction({ name: 'memory', data: {
        action: 'create', item: { name: name.trim(), room: room.trim(), place: place.trim() }
      }});
      wx.showToast({ title: '已保存到你的记录', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 450);
    } catch (err) {
      wx.showToast({ title: '保存失败，请检查云开发配置', icon: 'none' }); console.error(err);
    } finally { this.setData({ saving: false }); }
  }
});
