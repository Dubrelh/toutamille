(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HuafengRaffle = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var THRESHOLD = 5000;

  function getTicketCount(totalPrice) {
    var amount = parseInt(totalPrice, 10);
    if (isNaN(amount) || amount < THRESHOLD) return 0;
    return Math.floor(amount / THRESHOLD);
  }

  function getRemainingAmount(totalPrice) {
    var amount = parseInt(totalPrice, 10);
    if (isNaN(amount) || amount < 0) amount = 0;
    var remainder = amount % THRESHOLD;
    return remainder === 0 ? THRESHOLD : THRESHOLD - remainder;
  }

  function formatDrawDate(config) {
    if (!config || !config.drawDate) return 'Bientôt annoncé';
    var date = new Date(config.drawDate);
    if (isNaN(date.getTime())) return 'Bientôt annoncé';
    return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }

  return {
    THRESHOLD: THRESHOLD,
    getTicketCount: getTicketCount,
    getRemainingAmount: getRemainingAmount,
    formatDrawDate: formatDrawDate
  };
});
