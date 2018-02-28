/// <reference path="../app.d.ts" />

module SearchUCF.Directives {

    export function DirectoryResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/directory-results.html'
        }
    }

    export function LocationResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/location-results.html'
        }
    }

    export function MoreResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            scope: {
                link: '@'
            },
            templateUrl: 'static/templates/more-results.html'
        }
    }
}
