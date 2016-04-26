/// <reference path="../app.d.ts" />
module SearchUCF.Services {
    import Config = SearchUCF.Config;
    
    export enum SearchType {
        GOOGLE,
        DIRECTORY,
        LOCATION
    }
    
    export interface ISearchService {
        GetSearchResults(query: string, type: SearchUCF.Services.SearchType): ng.IHttpPromise<{}>;
    }
    
    export class SearchService {
        
        http: ng.IHttpService;
        location: ng.ILocationService;
        
        constructor($http: ng.IHttpService, $location: ng.ILocationService) {
            this.http = $http;
            this.location = $location;
        }
        
        GetSearchResults(query: string, type: SearchUCF.Services.SearchType): ng.IHttpPromise<{}> {
            switch(type) {
                case SearchUCF.Services.SearchType.GOOGLE:
                    var qs = this.location.search();
                    qs.cx = Config.GSS_KEY;
                    qs.key = Config.GOOGLE_API_KEY;
                    qs.q = query;
                    return this.http.get(Config.GOOGLE_SEARCH_API + $.param(qs));
                case SearchUCF.Services.SearchType.DIRECTORY:
                    return this.http.get(Config.SEARCH_SERVICE_URL + '?search=' + query);
                case SearchUCF.Services.SearchType.LOCATION:
                    return this.http.get(Config.LOCATIONS_SEARCH_URL + '?q=' + query);
            }
        }
    }
}
