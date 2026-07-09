const selectors = {
  loginButtonSelector: "#menu-login",
  usernameInputFieldSelector: "#input-input-username",
  passwordInputFieldSelector: "#input-input-password",
  getTicketButtonSelector: "#btn-event-detail-get-ticket-btn",
  getTicketButtonText: "Get Tickets",
  checkboxSelector: "#checkbox-event-agree-share-info",
  rememberCheckboxSelector: "#checkbox-input-is-remember",
  loginBtnSelector: "#btn-submit-login",
  //section ticket
  sectionEventTicketsSelector: "#section-event-tickets",
  ticketTypeHeaderSelector: "[id^='ticket-type-header-name']",
  ticketCardSelector: "[id^='ticket-card']",
  ticketNameSelector: "[id^='text-ticket-name']",
  ticketPriceSelector: "[id^='text-ticket-price']",
  btnBooknowSelector: "#btn-book-now-button",
  textBtnBooknow: "Book now",

  //ticket state
  increaseBtnSelector: "#icon-plus", //available
  checkAvailableSelector: "[id^='text-ticket'][id$='quantity']",
  ticketStateSelector: "[id^='text-ticket']",
  // checkUnavailableSelector: "[id^='text-ticket'][id$='unavailable']",
  // checkSaleEndedSelector: "[id^='text-ticket'][id$='quantity']",
  // checkSoldOutSelector: "[id^='text-ticket'][id$='sold-out']",

  selectZoneBtnSelector: "#btn-btn-select-seat",
  buyTicketBtnSelector: "#btn-btn-buy-ticket",
};

module.exports = selectors;
