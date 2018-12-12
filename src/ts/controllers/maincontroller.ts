/// <reference path="../app.d.ts" />
module SearchUCF.Controllers {

    // Search Controller
    export class MainController {

        static $inject = ['$scope', '$location'];

        scope: ng.IScope;
        location: ng.ILocationService;

        searchQuery: string;

        constructor($scope: ng.IScope, $location: ng.ILocationService, googleCtl, dirCtl, locCtl) {
            this.scope = $scope;
            this.location = $location;
            if (window.location.hash === '') {
                var params = SearchUCF.Utils.GetURLParams(window.location.search);
                this.location.search(params);
            }
            this.scope.$watch('mainCtl.searchQuery', this.HandleInput);

            if (this.location.url()) {
                var args = this.location.search();
                if (args) {
                    this.searchQuery = args.q;
                    this.UpdateLocation(args.q);
                }
            }

            this.OnHashChangeHandler();
        }

        OnHashChangeHandler() {
            this.scope.$watch(function () {
                return location.hash;
            }, function(value) {
                if(value.length > 2) {
                    var paramObj:any = SearchUCF.Utils.GetURLParams(window.location.hash);
                    if(paramObj.q) {
                        google.search.cse.element.getElement('two-column').execute(paramObj.q);
                        if($googleResultsContainer !== undefined) $googleResultsContainer.show();
                    }
                } else {
                    window.location.hash = '';
                    if($googleResultsContainer !== undefined) $googleResultsContainer.hide();
                }
            });
        }

        UpdateLocation(query) {
            this.location.search('q', query);
        }

        HandleInput(newValue, oldValue, scope) {
            var controller = scope.mainCtl;
            controller.UpdateLocation(newValue);
        }
    }
}
