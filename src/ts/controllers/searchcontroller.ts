/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    import Services = SearchUCF.Services;

    export class SearchController {

        static $inject = ['$scope', '$location', 'SearchService'];

        scope: ng.IScope;
        location: ng.ILocationService;

        searchService: Services.ISearchService;
        searchQuery: string;
        searchString: string;
        startIndex: number;
        endIndex: number;

        searchResults: any;
        featuredResults: any;
        directoryResults: any;
        locationResults: any;

        searchError: boolean = false;
        directoryError: boolean = false;
        locationError: boolean = false;

        resultCount: number;
        directoryResultCount: number;
        locationResultCount: number;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;
            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);

            if (this.location.url()) {
                var args = this.location.search();
                if (args) {
                    this.searchQuery = args.q;
                    this.GetSearchResults();
                }
            }

        }

        GetSearchResults() {
            this.resultCount = undefined;
            this.directoryResultCount = undefined;
            this.locationResultCount = undefined;

            this.searchService.GetGoogleResults(
                this.searchQuery,
                (data, status) => {
                    this.SearchSuccessHandler(data, status);
                },
                (error, code) => {
                    this.SearchErrorHandler(error, code);
                }
            );

            this.searchService.GetDirectoryResults(
                this.searchQuery,
                (data, status) => {
                    this.DirectorySuccessHandler(data, status);
                },
                (error, code) => {
                    this.DirectoryErrorHandler(error, code);
                }
            );

            this.searchService.GetLocationResults(
                this.searchQuery,
                (data, status) => {
                    this.LocationSuccessHandler(data, status);
                },
                (error, code) => {
                    this.LocationErrorHandler(error, code);
                }
            );
        }

        SearchSuccessHandler(data, status) {
            if (status !== 200) {
                this.searchError = true;
                return;
            }
            console.log(data);
            this.startIndex = data.queries.request[0].startIndex;
            this.endIndex = data.queries.request[0].count + this.startIndex - 1;
            this.resultCount = data.searchInformation.totalResults;
            this.searchResults = data.items;

            if (data.promotions !== undefined) {
                this.featuredResults = data.promotions;
            }
        }

        DirectorySuccessHandler(data, status) {
            console.log(data);
            this.directoryResultCount = data.resultCount;
            this.directoryResults = data.results;
        }

        LocationSuccessHandler(data, status) {
            console.log("Location: ");
            console.log(data);
            this.locationResultCount = data.results.locations.length;
            this.locationResults = data.results.locations;
        }

        SearchErrorHandler(error, code) {
            this.searchError = true;
        }

        DirectoryErrorHandler(error, code) {
            this.directoryError = true;
        }

        LocationErrorHandler(error, code) {
            this.locationError = true;
        }

        HandleInput(newValue, oldValue, scope) {
            var controller = scope.searchCtl;
            var args = controller.location.search();
            args.cx = null;
            args.key = null;

            controller.ResetSearch();

            if (controller.searchQuery) {
                args.q = controller.searchQuery;

            } else {
                args.q = null;
            }

            controller.location.search(args);

            if (controller.GetSearchResults !== undefined) {
                if (newValue !== oldValue && newValue) {
                    controller.GetSearchResults();
                }
            }
        }

        private ResetSearch() {
            this.searchResults = null;
            this.featuredResults = null;
            this.directoryResults = null;
            this.locationResults = null;

            this.searchError = false;
            this.directoryError = false;
            this.locationError = false;
        }
    }
}
