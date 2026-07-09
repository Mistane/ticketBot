require("dotenv").config();
const config = require("./config.example.json");

//   "url": "https://www.ticketmelon.com/rbscracing/vippackage"
// const link = "https://www.ticketmelon.com/";
// const link = "https://www.ticketmelon.com/vinpalace/dat-nuoc-thien-hung-ca";
// const link = config.url;
// const link = "https://www.ticketmelon.com/vinpalace/dat-nuoc-thien-hung-ca";
const link = "https://www.ticketmelon.com/tenthsound/tencore0110";
const {
  loginButtonSelector,
  usernameInputFieldSelector,
  passwordInputFieldSelector,
  getTicketButtonSelector,
  getTicketButtonText,
  checkboxSelector,
} = require("./constants/selectors");
const {pressGetTicket, eventTicket} = require("./pages/eventPage");
const {login} = require("./pages/loginPage");
const {checkSelectSeatBtn} = require("./utils/seat.util");

//user info
const email = process.env.USER_EMAIL;
const password = process.env.USER_PASSWORD;

const {chromium} = require("playwright");
(async () => {
  const browser = await chromium.launch({headless: false, channel: "chrome"});
  const page = await browser.newPage();
  await page.goto(link);

  //Login page----------------------
  await login(page);
  //-----------------------------------------------------------

  //Get ticket

  await pressGetTicket(page);
  await eventTicket(page);
  if (await checkSelectSeatBtn(page)) console.log("OK NAY PHAI MUA GHE");
  else console.log("OK DI THANG VO MUA VE LUON EM OI");

  return;
  await page.locator(checkboxSelector).click();
  await page
    .getByRole("button", {
      name: "Select Zone",
    })
    .click();
  //--------------------------------

  //Select ticket type
  //   await page
  //     .locator(".img-mapper-map area[shape='poly']")
  //     .nth(0)
  //     .click({force: true});
  const image = await page.locator("img[role='presentation']").nth(0);

  //select first seat => 0
  let seatNumber = 1;
  seatNumber--;
  const coords = await page
    .locator("area")
    .nth(seatNumber)
    .getAttribute("coords");
  const coordCenter = getCenterPoint(coords);

  await image.click({
    x: coordCenter.centerX,
    y: coordCenter.centerY,
  });
  //----------------------------

  //Select ticket quantity
  //   const plusButton = page.locator("button[class='MuiIconButton-root']").filter({
  //     has: page.locator(".icon-plus"),
  //   });

  const plusButton = await page.locator(".icon-plus");
  let ticketCounts = 3;

  for (let i = 0; i < ticketCounts; i++) {
    await plusButton.click();
  }

  await page
    .getByRole("button", {
      name: "Buy Tickets",
    })
    .click();
})();

function getCenterPoint(coords) {
  const nums = coords.split(",");
  console.log(nums);

  let minX = 1e9,
    maxX = -1,
    minY = 1e9,
    maxY = -1;

  for (let i = 0; i < nums.length; i += 2) {
    minX = Math.min(minX, nums[i]);
    maxX = Math.max(maxX, nums[i]);

    minY = Math.min(minY, nums[i + 1]);
    maxY = Math.max(maxY, nums[i + 1]);
  }

  //   console.log("min x : ", minX);
  //   console.log("max x : ", maxX);
  //   console.log("min y : ", minY);
  //   console.log("max y : ", maxY);

  return {
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2,
  };
}
