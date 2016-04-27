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
        
        http: ng.IHttpService;
        location: ng.ILocationService;
        
        constructor($http: ng.IHttpService, $location: ng.ILocationService) {
            this.http = $http;
            this.location = $location;
        }
        
        private GetSearchResults(query: Searches.SearchObject) {
            this.http.get(query.url, { params: query.params })
                .success((data, status) => {
                    query.success(data, status);
                }).error((error) => {
                    query.error(error); 
                });
        }
        
        GetGoogleResults(search: string, successCallback: Function, errorCallback: Function) {
            var args = this.location.search();
            args.cx = Config.GSS_KEY;
            args.key = Config.GOOGLE_API_KEY;
            this.GetSearchResults({
                params: args,
                success: successCallback,
                error: errorCallback,
                url: Config.GOOGLE_SEARCH_API
            });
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
                    q: search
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
