/// <reference path="app.d.ts" />
if (!String.prototype.startsWith) {
    String.prototype.startsWith = function(searchString, position) {
        position = position || 0;
        return this.indexOf(searchString, position) === position;
    };
}

module SearchUCF {
    export class Utils {
        static corsSupported(): boolean {
            if ( 'withCredentials' in new XMLHttpRequest() ) {
                return true;
            } else if ( typeof XDomainRequest !== 'undefined' ) {
                return false; // IE9 still has problems, so return false.
            } else {
                return false;
            }
        }

        static getPlaceholder(): string {
            return SearchUCF.Config.PLACEHOLDERS[SearchUCF.Utils.GetRandom(0, SearchUCF.Config.PLACEHOLDERS.length - 1)];
        }

        static GetRandom(min: number, max: number): number {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
    } 
}
