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
    
    export function googleMapDirections() {
        return (mapPoint: any) => {
            if (mapPoint) {
                return 'https://www.google.com/maps/dir/Current+Location/' + mapPoint[0] + ',' + mapPoint[1];
            } else {
                return '';
            }
        }
    }
    
    export function upperLetterFromIndex() {
        return (index: number) => {
            if (index >= 0) {
                return String.fromCharCode(65 + index);
            } else {
                return '';
            }
        }
    }

    export function numToAlpha() {
        return (i: number) => {
            return i >= 0 && i <= 26 ? String.fromCharCode(i + 65) : null;
        }
    }

}
