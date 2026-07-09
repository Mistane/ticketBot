const {
  btnBooknowSelector,
  increaseBtnSelector,
  checkAvailableSelector,
  ticketStateSelector,
} = require("../constants/selectors");

const ticketStates = require("../constants/ticketState");

async function containsBookNowBtn(element) {
  // console.log("ok vo anh 1");
  const button = await element.locator(btnBooknowSelector).nth(0);
  if (!(await button.isVisible())) return false;
  return true;
}

async function clickBooknowBtn(element) {
  await element.locator(btnBooknowSelector).nth(0).click();
}

async function containsQuantitySelection(element) {
  // console.log("ok vo anh 2");

  const button = await element.locator(checkAvailableSelector).nth(0);
  if (!(await button.isVisible())) return false;
  return true;
}

async function returnState(ticketCard) {
  const elements = await ticketCard.locator(ticketStateSelector);
  const count = await elements.count();
  //Ticket card structure is name ---- price ---- button
  //So if we want to query the exact button we need to get the last child since all elements start with ticketStateSelector
  const id = await elements.nth(count - 1).getAttribute("id");
  for (const [key, value] of Object.entries(ticketStates)) {
    if (id.endsWith(key)) return value;
    // console.log(`${key}: ${value}`);
  }
  if (await containsBookNowBtn(ticketCard)) return "BOOK_NOW";
  return "UNAVAILABLE";
  // if (await containsBookNowBtn(element)) return "book now";
  // else if (await containsQuantitySelection(element)) return "available";
  // return "unavailable";
}
module.exports = {
  returnState,
  clickBooknowBtn,
};
