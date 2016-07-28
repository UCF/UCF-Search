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

        static GetURLParams() {
            var params = decodeURIComponent(window.location.search.substring(1)),
                variables = params.split('&'),
                retval = {};

            for (var i = 0; i < variables.length; i++) {
                var paramName = variables[i].split('=');
                var key = SearchUCF.Utils.CorrectParamCase(paramName[0]);
                if (key !== null) {
                    retval[key] = paramName[1];
                }
            }

            return retval;
        }

        static CorrectParamCase(key: string): string {
            for (var i in SearchUCF.Config.PARAM_WHITELIST) {
                var param = SearchUCF.Config.PARAM_WHITELIST[i];
                if (key.toLowerCase() === param.toLowerCase()) {
                    return param;
                }
            }
        }
    } 
}
