Page({
  data: { items: [], loading: true },
  onShow() { this.loadItems(); },
  onPullDownRefresh() { this.loadItems().finally(() => wx.stopPullDownRefresh()); },
  async loadItems() {
    this.setData({ loading: true });
    try {
      const res = await wx.cloud.callFunction({ name: 'memory', data: { action: 'list' } });
      this.setData({ items: res.result.items || [] });
    } catch (err) {
      wx.showToast({ title: '读取失败，请检查云开发配置', icon: 'none' });
      console.error(err);
    } finally { this.setData({ loading: false }); }
  },
  goAdd() { wx.navigateTo({ url: '/pages/add/add' }); },
  async removeItem(e) {
    const id = e.currentTarget.dataset.id;
    const answer = await wx.showModal({ title: '删除这条记录？', content: '删除后无法恢复。' });
    if (!answer.confirm) return;
    try {
      await wx.cloud.callFunction({ name: 'memory', data: { action: 'delete', id } });
      this.loadItems();
    } catch (err) { wx.showToast({ title: '删除失败', icon: 'none' }); }
  }
});
