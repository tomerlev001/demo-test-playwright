import {test} from '../fixtures/base-test'
import {GENRES} from "../support/pages/pages/genres-side-menu.types";


test.describe('Test Suite', () => {
    test('Test website', async ({mainPage, page}) => {
        // const responsePromise = page.waitForResponse('https://api.rawg.io/api/games**')
        // await Promise.all([
        //     page.waitForResponse('https://api.rawg.io/api/games**'),
        //     mainPage.visit()
        // ])
        await mainPage.visitWithPageLoad()
        // await mainPage.visit()

        // const reponse = await responsePromise;
        // await page.waitForResponse('https://api.rawg.io/api/games**')


        await mainPage.genresSideMenu.clickOnGenre(GENRES.INDIE)
    })

    // test('Test website 2', async ({mainPage, page}) => {
    //     const responsePromise = page.waitForResponse('https://api.rawg.io/api/games**')
    //
    //     await mainPage.visit()
    //
    //     const reponse = await responsePromise;
    //
    //
    //     await mainPage.genresSideMenu.clickOnGenre(GENRES.INDIE)
    // })
    //
    // test('Test website 3', async ({mainPage, page}) => {
    //     const responsePromise = page.waitForResponse('https://api.rawg.io/api/games**')
    //
    //     await mainPage.visit()
    //
    //     const reponse = await responsePromise;
    //
    //
    //     await mainPage.genresSideMenu.clickOnGenre(GENRES.INDIE)
    // })
    //
    // test('Test website 4', async ({mainPage, page}) => {
    //     const responsePromise = page.waitForResponse('https://api.rawg.io/api/games**')
    //
    //     await mainPage.visit()
    //
    //     const reponse = await responsePromise;
    //
    //
    //     await mainPage.genresSideMenu.clickOnGenre(GENRES.INDIE)
    // })
})
