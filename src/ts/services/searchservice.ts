/// <reference path="../app.d.ts" />
module SearchUCF.Services {
    import Config = SearchUCF.Config;
    import Searches = SearchUCF.Searches;
    
    export interface ISearchService {
        GetSearchResults(query: Searches.SearchObject);
    }
    
    export class SearchService {
        
        http: ng.IHttpService;
        location: ng.ILocationService;
        
        constructor($http: ng.IHttpService, $location: ng.ILocationService) {
            this.http = $http;
            this.location = $location;
        }
        
        GetSearchResults(query: Searches.SearchObject) {
            this.http.get(query.url, { params: query.params })
                .success((data, status) => {
                    query.success(data, status);
                }).error((error) => {
                    query.error(error); 
                });
        }
    }
}
