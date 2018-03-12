/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    import Services = SearchUCF.Services;

    export class BaseController {
        static $inject = ['$scope', '$location', 'SearchService'];

        scope: ng.IScope;
        location: ng.ILocationService;

        searchService: Services.ISearchService;
        searchQuery: string;
        results: any;
        error: any;
        resultCount: number;
        timeoutId: number;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;

            if (this.location.search().q !== undefined) {
                this.GetSearchResults();
            }

            this.scope.$on('$locationChangeSuccess', () => {
                if (this.timeoutId) window.clearTimeout(this.timeoutId);
                this.timeoutId = window.setTimeout(() => {
                    this.GetSearchResults();
                }, 500);
            });
        }

        GetSearchResults() {
            this.searchQuery = this.location.search().q;
        }

        SuccessHandler(data, status) {
            if (status !== 200) {
                this.error = true;
                return;
            }
        }

        ErrorHandler(error, code) {
            this.error = true;
        }

        Reset() {
            this.results = null;
            this.resultCount = undefined;
            this.error = false;
        }
    }
}
