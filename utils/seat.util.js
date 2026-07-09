const {selectZoneBtnSelector} = require("../constants/selectors");

async function checkSelectSeatBtn(page) {
  const button = await page.locator(selectZoneBtnSelector).nth(0);
  if (await button.isVisible()) return true;
  return false;
}

module.exports = {
  checkSelectSeatBtn,
};
