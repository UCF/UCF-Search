/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {
    import Services = SearchUCF.Services; 
    
    export class LocationController extends SearchUCF.Controllers.BaseController {
        
        static $inject =['$scope', '$location', 'SearchService', 'NgMap'];

        selectedIndex: number;
        ngMap: any;
        map: any;

        constructor($scope: ng.IScope, $location: ng.ILocationService, searchService: Services.ISearchService, ngMap: any) {
            super($scope, $location, searchService);
            this.selectedIndex = null;
            this.ngMap = ngMap;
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
            this.results = data.results.locations;
            this.resultCount = data.results.locations.length;
            if (!this.map) {
                this.initMap();
            }
        }

        initMap() {
            this.map = this.ngMap.initMap('map');
        }
        
        onResultClick(point: any, index) {
            this.scope.map.panTo({
                lat: point[0],
                lng: point[1]    
            });
            
            this.selectedIndex = this.selectedIndex !== index ? index : null;
        }
    }
}
