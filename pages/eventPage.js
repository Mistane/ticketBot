const {
  getTicketButtonText,
  getTicketButtonSelector,
  sectionEventTicketsSelector,
  ticketCardSelector,
  ticketNameSelector,
} = require("../constants/selectors");
const {returnState, clickBooknowBtn} = require("../utils/ticket.util");
const {checkSelectSeatBtn} = require("../utils/seat.util");

async function pressGetTicket(page) {
  console.log("hello");
  // const button = await page.getByRole("button", {
  //   name: getTicketButtonText,
  // });

  const button = await page.locator(getTicketButtonSelector).nth(0);

  //   const button = await page.locator(getTicketButtonSelector);

  console.log("Get Ticket button detected - attempting click");
  await button.click();
}

async function eventTicket(page) {
  const section = await page.locator(sectionEventTicketsSelector);
  console.log(section);
  if (await section.isVisible()) {
    console.log("OK CO TON TAIN");
    //get all ticket card
    await page.waitForTimeout(1500); //random timeout to ensure we always get the elements? idk putting this in works so ig
    const ticketCards = await section.locator(ticketCardSelector);

    // console.log(ticketCards);
    let tickets = [];
    let count = await ticketCards.count();
    // console.log(count);
    for (let i = 0; i < count; i++) {
      // console.log(i);
      const ticketCard = await ticketCards.nth(i);
      const ticketName = await ticketCard
        .locator(ticketNameSelector)
        .innerText();
      //console.log(ticketName, " Thu ", i + 1);
      const state = await returnState(ticketCard);
      tickets.push({
        ticketName,
        state,
        locator: ticketCard,
      });
      // console.log(await returnState(ticketCard));
    }

    for (const ticketItem of tickets) {
      console.log(`${ticketItem.ticketName}---${ticketItem.state}`);
    }

    //check if the state is book now or available
    //if booknow click book now => to new page, redo process
    //if available increase quantity based on config.json (ticketCount)

    let state = "BOOK_NOW"; //placeholder
    if (state == "BOOK_NOW") {
      const [newPage] = await Promise.all([
        page.context().waitForEvent("page"),
        clickBooknowBtn(tickets[1].locator),
      ]);

      await newPage.waitForLoadState();

      // console.log(await newPage.url());

      await pressGetTicket(newPage);
      await eventTicket(newPage);
      if (await checkSelectSeatBtn(page)) console.log("OK NAY PHAI MUA GHE");
      else console.log("OK DI THANG VO MUA VE LUON EM OI");
    }
  }
}

async function checkIfDate(page) {}

module.exports = {
  pressGetTicket,
  eventTicket,
};
