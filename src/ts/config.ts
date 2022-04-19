/// <reference path="app.d.ts" />
module SearchUCF {
    export class Config {

        static GOOGLE_SEARCH_API:string = window.CONFIG.GOOGLE_SEARCH_API;
        static SEARCH_SERVICE_URL:string = window.CONFIG.SEARCH_SERVICE_URL;
        static LOCATIONS_SEARCH_URL:string = window.CONFIG.LOCATIONS_SEARCH_URL;
        static LOCATIONS_ROOT_URL: string = window.CONFIG.LOCATIONS_ROOT_URL;
        static SEARCH_SERVICE_RESULT_LIMIT:number = window.CONFIG.SEARCH_SERVICE_RESULT_LIMIT;
        static PLACEHOLDERS:Array<string> = window.CONFIG.PLACEHOLDERS;
        static PARAM_WHITELIST: Array<string> = window.CONFIG.PARAM_WHITELIST;
    }
}
