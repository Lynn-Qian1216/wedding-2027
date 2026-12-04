const packetButton = document.getElementById('red-packet');
const packetMessage = document.getElementById('message');

packetButton.addEventListener('click', () => {
  if (WeddingSchedule.getState().open) {
    window.location.assign('lottery.html');
    return;
  }
  packetMessage.textContent = '红包暂未开放，敬请期待！';
  packetMessage.scrollIntoView({ block: 'nearest' });
});
