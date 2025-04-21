/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    import Services = SearchUCF.Services;

    export class LocationController extends SearchUCF.Controllers.BaseController {

        static $inject =['$scope', '$location', 'SearchService'];

        selectedIndex: number | null;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            super($scope, $location, searchService);
            this.selectedIndex = null;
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
            if (data.results) {
                this.results = SearchUCF.Utils.filterLocationResults(data.results.locations);
                this.resultCount = data.results.locations.length;
            }
        }

        onResultClick(point: any, index) {
            this.selectedIndex = this.selectedIndex !== index ? index : null;
        }
    }
}
