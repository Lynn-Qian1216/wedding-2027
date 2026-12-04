const packetButton = document.getElementById('red-packet');
const packetMessage = document.getElementById('message');
const packetPreview = new URLSearchParams(window.location.search).get('preview') === '1';
document.getElementById('preview-note').hidden = !packetPreview;

packetButton.addEventListener('click', () => {
  if (packetPreview || WeddingSchedule.getState().open) {
    window.location.assign(packetPreview ? 'lottery.html?preview=1' : 'lottery.html');
    return;
  }
  packetMessage.textContent = '红包暂未开放，敬请期待！';
  packetMessage.scrollIntoView({ block: 'nearest' });
});
