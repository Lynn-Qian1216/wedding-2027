const lotteryPoster = document.getElementById('lottery-poster');
const lotteryStatus = document.getElementById('status');
const claimReminder = document.getElementById('claim-reminder');
let reminderAcknowledged = false;

document.getElementById('confirm-reminder').addEventListener('click', () => {
  reminderAcknowledged = true;
  claimReminder.close();
  updateLottery();
});
claimReminder.addEventListener('cancel', event => event.preventDefault());

function updateLottery() {
  const state = WeddingSchedule.getState();
  lotteryStatus.hidden = state.open;
  if (!state.open && lotteryStatus.textContent !== state.message) lotteryStatus.textContent = state.message;
  lotteryPoster.hidden = !state.open || !reminderAcknowledged;
  if (state.open && !reminderAcknowledged && !claimReminder.open) claimReminder.showModal();
  if (!state.open && claimReminder.open) claimReminder.close();
  if (state.open && !lotteryPoster.hasAttribute('src')) {
    lotteryPoster.src = lotteryPoster.dataset.src;
  }
}

updateLottery();
setInterval(updateLottery, 1000);
document.addEventListener('visibilitychange', updateLottery);
