import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "chai";


Given(/^DuckDuckGo page is opened$/, async function () {

    await browser.url("https://duckduckgo.com/");

    const acceptButton = await $('button*=Hyväksy kaikki');

    if (await acceptButton.isDisplayed()) {
        await acceptButton.click();
    }

    await browser.pause(2000);

});

When(/^Search with (.*)$/, async function (searchItem) {
    let ele = await $(`[name=q]`)
    await ele.setValue(searchItem)
    await browser.keys("Enter")
})

Then(/^Click on the first Search result$/, async function () {
    let ele = await $$(`<h3>`)
    await ele[0].click()
    await browser.pause(1000)
})

Then(/^URL should match (.*)$/, async function (expectedURL) {

    let url = await browser.getUrl()
    expect(url).to.equal(expectedURL)
})