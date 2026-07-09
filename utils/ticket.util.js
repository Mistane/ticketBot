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

async function returnState(element) {
  for (const [key, value] of Object.entries(ticketStates)) {
    const button = await element.locator(ticketStateSelector + `[id$=${key}]`);
    if (await button.isVisible()) {
      return value;
    }
    // console.log(`${key}: ${value}`);
  }
  if (await containsBookNowBtn(element)) return "BOOK_NOW";
  return "UNAVAILABLE";
  // if (await containsBookNowBtn(element)) return "book now";
  // else if (await containsQuantitySelection(element)) return "available";
  // return "unavailable";
}
module.exports = {
  returnState,
  clickBooknowBtn,
};
