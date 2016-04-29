/// <reference path="../app.d.ts" />
module SearchUCF.Filters {

    export function asHtml($sce : ng.ISCEService) {
        return (text: string) => {
            return $sce.trustAsHtml(text);
        }
    }

    asHtml.$inject = ["$sce"];

    export function removeDashes() {
        return (text: string) => {
            return text.replace(/-/g,'');
        }
    }

}
