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
            if (data.results) {
                this.results = data.results.locations;
                this.resultCount = data.results.locations.length;
                if (!this.map) {
                    this.initMap();
                }
            }
        }

        initMap() {
            this.map = this.ngMap.initMap('map');

            this.map.setOptions({
                styles: [{"featureType":"landscape","stylers":[{"saturation":-100},{"lightness":65},{"visibility":"on"}]},{"featureType":"poi","stylers":[{"saturation":-100},{"lightness":51},{"visibility":"simplified"}]},{"featureType":"road.highway","stylers":[{"saturation":-100},{"visibility":"simplified"}]},{"featureType":"road.arterial","stylers":[{"saturation":-100},{"lightness":30},{"visibility":"on"}]},{"featureType":"road.local","stylers":[{"saturation":-100},{"lightness":40},{"visibility":"on"}]},{"featureType":"transit","stylers":[{"saturation":-100},{"visibility":"simplified"}]},{"featureType":"administrative.province","stylers":[{"visibility":"off"}]},{"featureType":"water","elementType":"labels","stylers":[{"visibility":"on"},{"lightness":-25},{"saturation":-100}]},{"featureType":"water","elementType":"geometry","stylers":[{"hue":"#ffff00"},{"lightness":-25},{"saturation":-97}]}]
            });
        }
        
        onResultClick(point: any, index) {
            this.scope.map.panTo({
                lat: point[0],
                lng: point[1]    
            });
            
            this.selectedIndex = this.selectedIndex !== index ? index : null;
        }

        mouseLeave() {
            this.map.setOptions({
                styles: [{"featureType":"landscape","stylers":[{"saturation":-100},{"lightness":65},{"visibility":"on"}]},{"featureType":"poi","stylers":[{"saturation":-100},{"lightness":51},{"visibility":"simplified"}]},{"featureType":"road.highway","stylers":[{"saturation":-100},{"visibility":"simplified"}]},{"featureType":"road.arterial","stylers":[{"saturation":-100},{"lightness":30},{"visibility":"on"}]},{"featureType":"road.local","stylers":[{"saturation":-100},{"lightness":40},{"visibility":"on"}]},{"featureType":"transit","stylers":[{"saturation":-100},{"visibility":"simplified"}]},{"featureType":"administrative.province","stylers":[{"visibility":"off"}]},{"featureType":"water","elementType":"labels","stylers":[{"visibility":"on"},{"lightness":-25},{"saturation":-100}]},{"featureType":"water","elementType":"geometry","stylers":[{"hue":"#ffff00"},{"lightness":-25},{"saturation":-97}]}]
            });
        }

        mouseEnter() {
            this.map.setOptions({
                styles: []
            });
        }
    }
}
