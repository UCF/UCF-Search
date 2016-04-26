/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    
    import Services = SearchUCF.Services;
    
    export class SearchController {
        
        scope: any;
        location: ng.ILocationService;
        searchService: Services.ISearchService;
        
        searchQuery: string;
        
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;
            
            this.searchQuery = '';
            
            this.scope.$watch('searchResultsCtrl', this.HandleInput);
        }
        
        private GetSearchResults() {
            this.searchService.GetSearchResults(
                this.searchQuery, 
                Services.SearchType.GOOGLE,
                this.SearchSuccessHandler,
                this.SearchErrorHandler
            );
                
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.DIRECTORY,
                this.DirectorySuccessHandler,
                this.DirectoryErrorHandler
            );
            
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.LOCATION,
                this.LocationSuccessHandler,
                this.LocationErrorHandler
            );
        }
        
        SearchSuccessHandler() {
            
        }
        
        DirectorySuccessHandler() {
            
        }
        
        LocationSuccessHandler() {
            
        }
        
        SearchErrorHandler() {
            
        }
        
        DirectoryErrorHandler() {
            
        }
        
        LocationErrorHandler() {
            
        }
        
        HandleInput(newValue, oldValue) {
            if (this.searchQuery) {
                this.location.path('q=' + this.searchQuery);
            }
            
            if (newValue !== oldValue) {
                this.GetSearchResults();
            }
        }
    }
}
