/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    import Services = SearchUCF.Services;
    
    export class DirectoryController extends SearchUCF.Controllers.BaseController {
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.SearchService) {
            super($scope, $location, searchService);
        }
        
        GetSearchResults() {
            super.GetSearchResults();
            
            this.searchService.GetDirectoryResults(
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
            this.results = data.results;
            this.resultCount = data.resultCount;
        }
    }
}
