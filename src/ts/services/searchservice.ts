/// <reference path="../app.d.ts" />
module SearchUCF.Services {
    import Config = SearchUCF.Config;

    export interface ISearchService {
        GetGoogleResults(search: string, successCallback: Function, errorCallback: Function);
        GetDirectoryResults(search: string, successCallback: Function, errorCallback: Function);
        GetLocationResults(search: string, successCallback: Function, errorCallback: Function);
        GetGenericResults(url: string, params: any, successCallback: Function, errorCallback: Function);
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

        GetGoogleResults(search: string, successCallback: Function, errorCallback: Function) {
            var args = this.UpdateLocation(search);
            args.cx = Config.GSS_KEY;
            args.key = Config.GOOGLE_API_KEY;

            this.GetSearchResults({
                params: args,
                success: successCallback,
                error: errorCallback,
                url: Config.GOOGLE_SEARCH_API
            });
            this.previousQuery = search;
        }

        GetDirectoryResults(search: string, successCallback: Function, errorCallback: Function) {
            this.GetSearchResults({
                params: {
                    search: search,
                    limit: Config.SEARCH_SERVICE_RESULT_LIMIT
                },
                success: successCallback,
                error: errorCallback,
                url: Config.SEARCH_SERVICE_URL
            });
        }

        GetLocationResults(search: string, successCallback: Function, errorCallback: Function) {
            this.GetSearchResults({
                params: {
                    q: search,
                    extended: true
                },
                success: successCallback,
                error: errorCallback,
                url: Config.LOCATIONS_SEARCH_URL
            });
        }

        GetGenericResults(url: string, params: any, successCallback: Function, errorCallback: Function) {
            this.GetSearchResults({
                params: params,
                success: successCallback,
                error: errorCallback,
                url: url
            });
        }
    }
}
