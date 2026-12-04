// 所有时间均明确使用北京时间（UTC+8），不依赖访客所在时区。
globalThis.WeddingSchedule = (() => {
  const sessions = [
    { start: Date.parse('2027-01-01T11:58:00+08:00'), end: Date.parse('2027-01-01T14:58:00+08:00'), label: '午宴', hours: '11:58–14:58' },
    { start: Date.parse('2027-01-01T17:58:00+08:00'), end: Date.parse('2027-01-01T21:58:00+08:00'), label: '晚宴', hours: '17:58–21:58' },
  ];
  function getState(now = Date.now()) {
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
