const lotteryPoster = document.getElementById('lottery-poster');
const scanTip = document.getElementById('scan-tip');
const lotteryStatus = document.getElementById('status');
const lotteryPreview = new URLSearchParams(window.location.search).get('preview') === '1';
document.getElementById('preview-note').hidden = !lotteryPreview;

function updateLottery() {
  const state = lotteryPreview
    ? { open: true, message: '请长按下方图片，识别小程序码' }
    : WeddingSchedule.getState();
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
