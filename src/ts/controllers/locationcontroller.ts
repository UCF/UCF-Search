/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    import Services = SearchUCF.Services;
    
    export class LocationController extends SearchUCF.Controllers.BaseController {
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            super($scope, $location, searchService);
        }
        
        GetSearchResults() {
            super.GetSearchResults();
            
            this.searchService.GetLocationResults(
                this.searchQuery,
                (data, status) => {
                    this.SuccessHandler(data, status);
                },
                (error, code) => {
                    this.ErrorHandler(error, code);
                }
            )
        }
        
        SuccessHandler(data, status) {
            super.SuccessHandler(data, status);
            this.results = data.results.locations;
            this.resultCount = data.results.locations.length;
        }
    }
}
