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
        
        searchError: boolean = false;
        directoryError: boolean = false;
        locationError: boolean = false;
        
        resultCount: number;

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
