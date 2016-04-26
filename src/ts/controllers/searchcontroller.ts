/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    
    import Services = SearchUCF.Services;
    
    export class SearchController {
        
        scope: ng.IScope;
        location: ng.ILocationService;
        searchService: Services.ISearchService;
        
        searchQuery: string;
        
        searchResults: any;
        directoryResults: any;
        locationResults: any;
        
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;        
            
            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);
            
        }
        
        GetSearchResults() {
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.GOOGLE,
                (data, status) => {
                    this.SearchSuccessHandler(data, status);
                },
                (error) => {
                    this.SearchErrorHandler(error);
                }
            );
                
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.DIRECTORY,
                (data, status) => {
                    this.DirectorySuccessHandler(data, status);
                },
                (error) => {
                    this.DirectoryErrorHandler(error);
                }
            );
            
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.LOCATION,
                (data, status) => {
                    this.LocationSuccessHandler(data, status);
                },
                (error) => {
                    this.LocationErrorHandler(error);
                }
            );
        }
        
        SearchSuccessHandler(data, status) {
            this.searchResults = data.items;
        }
        
        DirectorySuccessHandler(data, status) {
            this.directoryResults = data;
        }
        
        LocationSuccessHandler(data, status) {
            this.locationResults = data.results.locations;
        }
        
        SearchErrorHandler(error) {
            console.log(error);
        }
        
        DirectoryErrorHandler(error) {
            console.log(error);
        }
        
        LocationErrorHandler(error) {
            console.log(error);
        }
        
        HandleInput(newValue, oldValue, scope) {
            var controller = scope.searchCtl;
            
            if (controller.searchQuery) {
                controller.location.path('q=' + controller.searchQuery);
            }
            
            if (controller.GetSearchResults !== undefined) {
                
                if (newValue !== oldValue) {
                    controller.GetSearchResults();
                }
            
            }
        }
    }
}
