import {test as base} from "@playwright/test";
import {MainPage} from "../support/pages/pages/main.page";

type MyFixtures = {
    mainPage: MainPage;
}

export const test = base.extend<MyFixtures>({
    mainPage: async ({page}, use) => {
        await use(new MainPage(page))
    }
})

export {expect} from '@playwright/test';