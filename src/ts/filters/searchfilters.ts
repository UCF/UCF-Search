/// <reference path="../app.d.ts" />
module SearchUCF.Filters {

    import Config = SearchUCF.Config;

    export function formatLocation($sce : ng.ISCEService) {
        return (text: string) => {
            if (text) {
                return Config.LOCATIONS_ROOT_URL + text;
            } else {
                return '';
            }
        }
    }

    formatLocation.$inject = ["$sce"];

    export function removeDashes() {
        return (text: string) => {
            if (text) {
                return text.replace(/-/g, '');
            } else {
                return '';
            }
        }
    }

}
