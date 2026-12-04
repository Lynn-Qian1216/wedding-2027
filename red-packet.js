// 填入确认后的 HTTPS 红包领取链接；留空时显示未开放提示。
const RED_PACKET_URL = '';

document.getElementById('red-packet').addEventListener('click', () => {
  if (RED_PACKET_URL) {
    const destination = new URL(RED_PACKET_URL);
    if (destination.protocol === 'https:') {
      window.location.assign(destination.href);
      return;
    }
  }
  document.getElementById('message').textContent = '红包暂未开放，敬请期待！';
});
