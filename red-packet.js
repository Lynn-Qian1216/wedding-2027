const packetButton = document.getElementById('red-packet');
const packetMessage = document.getElementById('message');

function updatePacketStatus() {
  const state = WeddingSchedule.getState();
  packetButton.textContent = state.open ? '领取红包' : '查看抽奖时间';
  if (packetMessage.textContent !== state.message) packetMessage.textContent = state.message;
}

packetButton.addEventListener('click', () => {
  if (WeddingSchedule.getState().open) {
    window.location.assign('lottery.html');
    return;
  }
  updatePacketStatus();
  packetMessage.scrollIntoView({ block: 'nearest' });
});

updatePacketStatus();
setInterval(updatePacketStatus, 1000);
document.addEventListener('visibilitychange', updatePacketStatus);
