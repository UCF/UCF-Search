/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    import Services = SearchUCF.Services;

    export class SearchController {

        scope: ng.IScope;
        location: ng.ILocationService;
        searchService: Services.ISearchService;

        searchQuery: string;
        searchString: string;
        startIndex: number;

        searchResults: any;
        featuredResults: any;
        directoryResults: any;
        locationResults: any;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;

            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);

            if (this.location.url()) {
                var args = this.location.search();
                if (this.searchQuery) {
                    this.searchQuery = args.q;
                    this.GetSearchResults();   
                }
            }

        }

        GetSearchResults() {
            this.ResetSearch();
            
            this.searchService.GetGoogleResults(
                this.searchQuery,
                (data, status) => {
                    this.SearchSuccessHandler(data, status);
                },
                (error) => {
                    this.SearchErrorHandler(error);
                }
            );
            
            this.searchService.GetDirectoryResults(
                this.searchQuery,
                (data, status) => {
                    this.DirectorySuccessHandler(data, status);
                },
                (error) => {
                    this.DirectoryErrorHandler(error);
                }
            );
            
            this.searchService.GetLocationResults(
                this.searchQuery,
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
            if (data.promotions !== undefined) {
                this.featuredResults = data.promotions;   
            }
        }

        DirectorySuccessHandler(data, status) {
            this.directoryResults = data.results;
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
                var args = controller.location.search();
                args.q = controller.searchQuery;
                args.cx = null;
                args.key = null;
                controller.location.search(args);
            } else {
                var args:any = {};
                controller.location.search(args);
            }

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
        }
    }
}
