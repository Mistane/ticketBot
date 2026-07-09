const {
  loginBtnSelector,
  usernameInputFieldSelector,
  passwordInputFieldSelector,
  rememberCheckboxSelector,
  loginButtonSelector,
} = require("../constants/selectors");
const email = process.env.USER_EMAIL;
const password = process.env.USER_PASSWORD;

async function login(page) {
  await page.locator(loginButtonSelector).click();
  await page.locator(usernameInputFieldSelector).fill(email);
  await page.locator(passwordInputFieldSelector).fill(password);
  await page.locator(rememberCheckboxSelector).click();
  await page.locator(loginBtnSelector).click();
}

module.exports = {
  login,
};
