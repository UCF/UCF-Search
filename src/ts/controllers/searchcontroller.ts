/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    import Services = SearchUCF.Services;

    // Search Controller
    export class SearchController {

        static $inject = ['$scope', '$location', 'SearchService', 'NgMap'];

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

        locationMap: any;
        
        pages: Array<number>;
        nextPage: any;
        prevPage: any;
        currentPage: number;

        searchError: boolean = false;
        directoryError: boolean = false;
        locationError: boolean = false;

        resultCount: number;
        directoryResultCount: number;
        locationResultCount: number;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService, ngMap) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;
            this.pages = new Array<number>();
            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);
            var ref = this;
            ngMap.getMap().then(function(map) {
               ref.locationMap = map;
            });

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
        
        prevPageHandler() {
            this.startIndex = this.prevPage[0].startIndex;
            this.location.search('start', this.startIndex);
            this.GetSearchResults();
        }
        
        nextPageHandler() {
            this.startIndex = this.nextPage[0].startIndex;
            this.location.search('start', this.startIndex);
            this.GetSearchResults();
        }
        
        goToPageHandler(pageNumber) {
            this.startIndex = ((pageNumber - 1) * 10) + 1;
            this.location.search('start', this.startIndex);
            this.GetSearchResults();
        }
        
        onPointMouseOver(e, result, context) {
            var index = context.locationResults.indexOf(result);
            context.locationResults[index].active = true;
        }
        
        onPointMouseOut(e, result, context) {
            var index = context.locationResults.indexOf(result);
            context.locationResults[index].active = false;
        }
        
        private pagination() {
            var totalPages = Math.ceil(this.resultCount / 10);
            this.currentPage = Math.ceil(this.startIndex / 10);
            var startPage = this.currentPage <= 6 ? 1 : this.currentPage - 5;
            var endPage = startPage + 10;
            this.pages = new Array<number>();
            
            for(var i = startPage; i < endPage; i++) {
                this.pages.push(i);
            }
        }

        SearchSuccessHandler(data, status) {
            if (status !== 200) {
                this.searchError = true;
                return;
            }

            this.nextPage = data.queries.nextPage;
            this.prevPage = data.queries.previousPage;
            this.startIndex = data.queries.request[0].startIndex;
            this.endIndex = data.queries.request[0].count + this.startIndex - 1;
            this.resultCount = data.searchInformation.totalResults;
            this.searchResults = data.items;
            
            this.pagination();

            if (data.promotions !== undefined) {
                this.featuredResults = data.promotions;
            }
        }

        DirectorySuccessHandler(data, status) {
            this.directoryResultCount = data.resultCount;
            this.directoryResults = data.results;
        }

        LocationSuccessHandler(data, status) {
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

            if (controller.GetSearchResults !== undefined) {
                if (newValue !== oldValue && newValue) {
                    controller.location.search('q', newValue)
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
