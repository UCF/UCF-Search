/// <reference path="../app.d.ts" />

module SearchUCF.Directives {

    export function LoadingDirective():ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/loading.html'
        }
    }

    export function NoResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            scope: {
                searchQuery: '@'
            },
            templateUrl: 'static/templates/no-results.html'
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
