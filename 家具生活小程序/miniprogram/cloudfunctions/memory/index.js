const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const memories = db.collection('memories');

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  if (!OPENID) throw new Error('未能识别当前微信用户');

  if (event.action === 'list') {
    const result = await memories.where({ _openid: OPENID }).orderBy('createdAt', 'desc').limit(100).get();
    return { items: result.data };
  }

  if (event.action === 'create') {
    const item = event.item || {};
    const name = String(item.name || '').trim();
    const room = String(item.room || '').trim();
    const place = String(item.place || '').trim();
    if (!name || !room || !place || name.length > 40 || room.length > 30 || place.length > 60) {
      throw new Error('记录内容不完整或超出长度限制');
    }
    const result = await memories.add({ data: {
      name, room, place, createdAt: db.serverDate(), updatedAt: db.serverDate()
    }});
    return { id: result._id };
  }

  if (event.action === 'delete') {
    const id = String(event.id || '');
    if (!id || id.length > 100) throw new Error('无效的记录编号');
    const owned = await memories.where({ _id: id, _openid: OPENID }).get();
    if (!owned.data.length) throw new Error('记录不存在');
    await memories.doc(id).remove();
    return { success: true };
  }

  throw new Error('不支持的操作');
};
