import {GenresSideMenuSection} from "./genres-side-menu.section";
import {Page, Response} from "@playwright/test";


export class MainPage {
    public genresSideMenu: GenresSideMenuSection;

    constructor(
        public page: Page,
    ) {
        this.genresSideMenu = new GenresSideMenuSection(page);
    }

    visit(): Promise<Response | null> {
        return this.page.goto(`/`);
    }

    async visitWithPageLoad(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse('https://api.rawg.io/api/games**'),
            this.visit()
        ])
    }
}