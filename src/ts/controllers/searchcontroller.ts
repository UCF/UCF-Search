/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    import Services = SearchUCF.Services;

    export class SearchController {

        scope: ng.IScope;
        location: ng.ILocationService;
        searchService: Services.ISearchService;

        searchQuery: string;
        startIndex: number;

        searchResults: any;
        directoryResults: any;
        locationResults: any;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            this.scope = $scope;
            this.location = $location;
            this.searchService = searchService;

            this.scope.$watch('searchCtl.searchQuery', this.HandleInput);

            if (this.location.path()) {
                var args = this.location.search();
                this.searchQuery = args.q;
                this.GetSearchResults();
            }

        }

        GetSearchResults() {
            var googleSearch = new SearchUCF.Searches.GoogleSearch({
                params: {
                    q: this.searchQuery
                },
                success: (data, status) => {
                    this.SearchSuccessHandler(data, status);
                },
                error: (error) => {
                    this.SearchErrorHandler(error);
                }
            }).combineQueryArgs(this.location.search());
            
            this.searchService.GetSearchResults(googleSearch);
            
            this.searchService.GetSearchResults(
                new SearchUCF.Searches.DirectorySearch({
                    params: {
                        search: this.searchQuery
                    },
                    success: (data, status) => {
                        this.DirectorySuccessHandler(data, status);
                    },
                    error: (error) => {
                        this.DirectoryErrorHandler(error);
                    }
                })
            );
            
            this.searchService.GetSearchResults(
                new SearchUCF.Searches.LocationSearch({
                    params: {
                        q: this.searchQuery
                    },
                    success: (data, status) => {
                        this.LocationSuccessHandler(data, status);
                    },
                    error: (error) => {
                        this.LocationErrorHandler(error);
                    }
                })
            );
        }

        SearchSuccessHandler(data, status) {
            this.searchResults = data.items;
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
                args.x = 'something else';
                controller.location.search(args);
            }

            if (controller.GetSearchResults !== undefined) {

                if (newValue !== oldValue) {
                    controller.GetSearchResults();
                }

            }
        }
    }
}
