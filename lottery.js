const lotteryPoster = document.getElementById('lottery-poster');
const scanTip = document.getElementById('scan-tip');
const lotteryStatus = document.getElementById('status');

function updateLottery() {
  const state = WeddingSchedule.getState();
  if (lotteryStatus.textContent !== state.message) lotteryStatus.textContent = state.message;
  lotteryPoster.hidden = !state.open;
  scanTip.hidden = !state.open;
  if (state.open && !lotteryPoster.hasAttribute('src')) {
    lotteryPoster.src = lotteryPoster.dataset.src;
  }
}

updateLottery();
setInterval(updateLottery, 1000);
document.addEventListener('visibilitychange', updateLottery);
