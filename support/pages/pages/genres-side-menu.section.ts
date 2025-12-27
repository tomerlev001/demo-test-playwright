import {Page} from "@playwright/test";
import {GENRES} from "./genres-side-menu.types";

export class GenresSideMenuSection {
    constructor(private readonly page: Page) {
    }

    get elements() {
        return {
            genresSideMenu: () => this.page.locator('.chakra-heading', {hasText: 'Genres'}).locator('..'),
        }
    }

    clickOnGenre(genre: GENRES) {
        return this.elements.genresSideMenu().getByText(genre).click();
    }
}