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
            var i = Math.floor(Math.random() * (SearchUCF.Config.PLACEHOLDERS.length, 0 + 1)) + 0;
            return SearchUCF.Config.PLACEHOLDERS[i];
        }
    } 
}
