const {
  getTicketButtonText,
  getTicketButtonSelector,
  sectionEventTicketsSelector,
  ticketCardSelector,
  ticketNameSelector,
} = require("../constants/selectors");

async function pressGetTicket(page) {
  console.log("hello");
  const button = await page.getByRole("button", {
    name: getTicketButtonText,
  });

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
    // await page.waitForTimeout(2000);
    const ticketCards = await section.locator(ticketCardSelector);

    // console.log(ticketCards);
    let count = await ticketCards.count();
    for (let i = 0; i < count; i++) {
      const ticketCard = await ticketCards.nth(i);
      const ticketName = await ticketCard
        .locator(ticketNameSelector)
        .innerText();
      console.log(ticketName, " Thu ", i + 1);
    }
  }
}

async function checkIfDate(page) {}

module.exports = {
  pressGetTicket,
  eventTicket,
};
