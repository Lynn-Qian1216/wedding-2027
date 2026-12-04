// 所有时间均明确使用北京时间（UTC+8），不依赖访客所在时区。
globalThis.WeddingSchedule = (() => {
  // 临时测试结束后设为 null，并恢复页面上的正式开放时间文案。
  const temporaryOpening = Date.parse('2026-12-04T17:50:00+08:00');
  const sessions = [
    { start: Date.parse('2027-01-01T11:58:00+08:00'), end: Date.parse('2027-01-01T14:58:00+08:00'), label: '午宴', hours: '11:58–14:58' },
    { start: Date.parse('2027-01-01T17:58:00+08:00'), end: Date.parse('2027-01-01T21:58:00+08:00'), label: '晚宴', hours: '17:58–21:58' },
  ];
  function getState(now = Date.now()) {
    if (temporaryOpening !== null) {
      return now >= temporaryOpening
        ? { open: true, message: '红包抽奖测试已开放，请长按下方图片识别小程序码' }
        : { open: false, message: '红包暂未开放，将于北京时间 2026 年 12 月 4 日 17:50 开放测试' };
    }
    const active = sessions.find(session => now >= session.start && now < session.end);
    if (active) return { open: true, message: `${active.label}抽奖进行中，${active.hours.split('–')[1]} 截止` };
    const next = sessions.find(session => now < session.start);
    if (!next) return { open: false, message: '本次婚礼抽奖已结束，感谢您的祝福！' };
    const message = now < sessions[0].start
      ? '抽奖尚未开始，将于北京时间 2027 年 1 月 1 日 11:58 开放'
      : '午宴抽奖已结束，晚宴抽奖将于北京时间 17:58 开放';
    return { open: false, message };
  }
  return Object.freeze({ getState });
})();
