/// <reference path="../app.d.ts" />
module SearchUCF.Services {
    import Config = SearchUCF.Config;
    
    export enum SearchType {
        GOOGLE,
        DIRECTORY,
        LOCATION
    }
    
    export interface ISearchService {
        GetSearchResults(query: string, type: SearchUCF.Services.SearchType, successCallback: Function, errorCallback: Function);
    }
    
    export class SearchService {
        
        http: ng.IHttpService;
        location: ng.ILocationService;
        
        constructor($http: ng.IHttpService, $location: ng.ILocationService) {
            this.http = $http;
            this.location = $location;
        }
        
        GetSearchResults(query: string, type: SearchUCF.Services.SearchType, successCallback: Function, errorCallback: Function) {
            switch(type) {
                case SearchUCF.Services.SearchType.GOOGLE:
                    var qs = this.location.search();
                    qs.cx = Config.GSS_KEY;
                    qs.key = Config.GOOGLE_API_KEY;
                    qs.q = query;
                    this.http.get(Config.GOOGLE_SEARCH_API, { params: qs })
                        .success((data) => { 
                            successCallback(data); 
                        }).error((error) => {
                            errorCallback(error)
                        });
                    break;
                case SearchUCF.Services.SearchType.DIRECTORY:
                    this.http.get(Config.SEARCH_SERVICE_URL + '?search=' + query)
                        .success((data) => {
                            successCallback(data);
                        }).error((error) => {
                            errorCallback(error);
                        });
                    break;
                case SearchUCF.Services.SearchType.LOCATION:
                    this.http.get(Config.LOCATIONS_SEARCH_URL + '?q=' + query)
                        .success((data) => {
                            successCallback(data);
                        }).error((error) => {
                            errorCallback(error);
                        });
                    break;
            }
        }
    }
}
