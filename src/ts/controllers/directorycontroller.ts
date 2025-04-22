/// <reference path="../app.d.ts" />
namespace SearchUCF.Controllers {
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
            this.results = data.results.filter(result => result.from_table !== 'staff');
            this.resultCount = data.resultCount;
        }
    }
}
