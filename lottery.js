const lotteryPoster = document.getElementById('lottery-poster');
const lotteryStatus = document.getElementById('status');
const claimReminder = document.getElementById('claim-reminder');
const previewTip = document.getElementById('preview-tip');
let reminderAcknowledged = false;

document.getElementById('confirm-reminder').addEventListener('click', () => {
  reminderAcknowledged = true;
  claimReminder.close();
  updateLottery();
});
claimReminder.addEventListener('cancel', event => event.preventDefault());

lotteryPoster.addEventListener('click', () => {
  if (!WeddingSchedule.getState().open || !reminderAcknowledged) return;
  const imageUrl = new URL(lotteryPoster.dataset.src, window.location.href).href;
  const bridge = window.WeixinJSBridge;
  if (bridge && typeof bridge.invoke === 'function') {
    try {
      bridge.invoke('imagePreview', { current: imageUrl, urls: [imageUrl] }, result => {
        const outcome = result && (result.err_msg || result.errMsg);
        if (outcome && /fail|deny|denied|not exist|not_exist|not support|not_support/i.test(outcome)) {
          window.location.assign(imageUrl);
        }
      });
      return;
    } catch {
      // 客户端不提供预览能力时，使用可直接保存的原图。
    }
  }
  window.location.assign(imageUrl);
});

function updateLottery() {
  const state = WeddingSchedule.getState();
  lotteryStatus.hidden = state.open;
  if (!state.open && lotteryStatus.textContent !== state.message) lotteryStatus.textContent = state.message;
  lotteryPoster.hidden = !state.open || !reminderAcknowledged;
  previewTip.hidden = lotteryPoster.hidden;
  if (state.open && !reminderAcknowledged && !claimReminder.open) claimReminder.showModal();
  if (!state.open && claimReminder.open) claimReminder.close();
  if (state.open && !lotteryPoster.hasAttribute('src')) {
    lotteryPoster.src = lotteryPoster.dataset.src;
  }
}

updateLottery();
setInterval(updateLottery, 1000);
document.addEventListener('visibilitychange', updateLottery);
