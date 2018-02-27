/// <reference path="../app.d.ts" />
module SearchUCF.Services {
    import Config = SearchUCF.Config;

    export interface ISearchService {
        GetDirectoryResults(search: string, successCallback: Function, errorCallback: Function);
        GetLocationResults(search: string, successCallback: Function, errorCallback: Function);
    }

    export class SearchService {

        static $inject = ['$http', '$location'];

        http: ng.IHttpService;
        location: ng.ILocationService;
        previousQuery: string;

        constructor($http: ng.IHttpService, $location: ng.ILocationService) {
            this.http = $http;
            this.location = $location;
        }

        private GetSearchResults(query: any) {
            this.http.get(query.url, { params: query.params })
                .success((data, status) => {
                    query.success(data, status);
                }).error((error, code) => {
                    query.error(error, code);
                });
        }

        private UpdateLocation(search: string) {
            var args = this.location.search();
            if (search !== this.previousQuery) {
                args.start = null;
            }
            for(var arg in args) {
                if (arg === 'cx' || arg === 'key') {
                    args[arg] = null;
                }
            }

            this.location.search(args);

            return args;
        }

        GetDirectoryResults(search: string, successCallback: Function, errorCallback: Function) {
            var args = {
                search: search,
                limit: Config.SEARCH_SERVICE_RESULT_LIMIT,
                type: null
            };

            if ( SearchUCF.Config.PROXY ) {
                args.type = 'directory';
            }

            this.GetSearchResults({
                params: args,
                success: successCallback,
                error: errorCallback,
                url: Config.PROXY ? Config.PROXY_URL : Config.SEARCH_SERVICE_URL
            });
        }

        GetLocationResults(search: string, successCallback: Function, errorCallback: Function) {
            var args = {
                q: search,
                extended: true,
                type: null
            };

            if (Config.PROXY) {
                args.type = 'location';
            }

            this.GetSearchResults({
                params: args,
                success: successCallback,
                error: errorCallback,
                url: Config.PROXY ? Config.PROXY_URL : Config.LOCATIONS_SEARCH_URL
            });
        }
    }
}
