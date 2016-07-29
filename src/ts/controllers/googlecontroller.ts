/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    import Services = SearchUCF.Services;
    
    export class GoogleController extends SearchUCF.Controllers.BaseController {
        startIndex: number;
        endIndex: number;
        spelling: any;
        featuredResults: any;
        pages: Array<number>
        nextPage: any;
        prevPage: any;
        currentPage: number;
        pageCount: number;
        
        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService) {
            super($scope, $location, searchService);
        }
        
        GetSearchResults() {
            super.GetSearchResults();
            
            this.searchService.GetGoogleResults(
                this.searchQuery,
                (data, status) => {
                    this.SuccessHandler(data, status);
                },
                (error, code) => {
                    this.ErrorHandler(error, code);
                }
            )
        }
        
        prevPageHandler() {
            this.startIndex = this.prevPage[0].startIndex;
            this.location.search('start', this.startIndex);
            this.scrollToTop();
            this.GetSearchResults();
        }
        
        nextPageHandler() {
            this.startIndex = this.nextPage[0].startIndex;
            this.location.search('start', this.startIndex);
            this.scrollToTop();
            this.GetSearchResults();
        }
        
        goToPageHandler(pageNumber: number) {
            this.startIndex = ((pageNumber - 1) * 10) + 1;
            this.location.search('start', this.startIndex);
            this.scrollToTop();
            this.GetSearchResults();
        }
        
        private scrollToTop() {
            $('body').animate({
                scrollTop: 0
            }, 250);
        }

        private pagination() {
            var pages = $(document).innerWidth() < 768 ? 5 : 10
            var middlePage = pages == 5 ? 3 : 6;

            this.currentPage = Math.ceil(this.startIndex / 10);
            var startPage = this.currentPage < middlePage ? 1 : this.currentPage - middlePage + 1;
            var endPage = this.pageCount < 10 ? this.pageCount : startPage + pages;
            this.pages = new Array<number>();
            
            for (var i = startPage; i < endPage; i++) {
                this.pages.push(i);
            }
        }
        
        SuccessHandler(data, status) {
            super.SuccessHandler(data, status);
            
            this.nextPage = data.queries.nextPage;
            this.prevPage = data.queries.previousPage;
            this.startIndex = data.queries.request[0].startIndex;
            this.endIndex = data.queries.request[0].count + this.startIndex - 1;
            this.resultCount = data.searchInformation.totalResults;
            this.results = data.items;
            this.spelling = data.spelling;
            this.pageCount = Math.ceil(this.resultCount / 10);
            
            this.pagination();
            
            if (data.promotions !== undefined) {
                this.featuredResults = data.promotions;
            }
        }
        
        Reset() {
            super.Reset();
            this.featuredResults = null;
        }
    }
}
