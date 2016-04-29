/// <reference path="../app.d.ts" />
module SearchUCF.Filters {

    export function formatLocation($sce : ng.ISCEService) {
        return (text: string) => {
            if (text) {
                return $sce.trustAsHtml(text.replace('/locations/', 'http://map.ucf.edu/locations/'));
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
