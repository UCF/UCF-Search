/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    
    import Services = SearchUCF.Services;
    
    export class SearchController {
        
        scope: ng.IScope;
        location: ng.ILocationService;
        searchService: Services.ISearchService;
        
        searchQuery: string;
        
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;
            
            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);
            
        }
        
        GetSearchResults() {
            this.searchService.GetSearchResults(
                this.searchQuery, 
                Services.SearchType.GOOGLE)
                .success(this.SearchSuccessHandler)
                .error(this.SearchErrorHandler);
                
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.DIRECTORY)
                .success(this.DirectorySuccessHandler)
                .error(this.DirectoryErrorHandler);
            
            this.searchService.GetSearchResults(
                this.searchQuery,
                Services.SearchType.LOCATION)
                .success(this.LocationSuccessHandler)
                .error(this.LocationErrorHandler);
        }
        
        SearchSuccessHandler(data) {
            console.log(data);
        }
        
        DirectorySuccessHandler(data) {
            console.log(data)
        }
        
        LocationSuccessHandler(data) {
            console.log(data);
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
