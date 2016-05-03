/// <reference path="../app.d.ts" />

module SearchUCF.Directives {

    export function SearchFormDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/search-form.html'
        }
    }

    export function FeaturedResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/featured-results.html'
        }
    }

    export function SearchResultsDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/search-results.html'
        }
    }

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
    
    export function PaginationDirective(): ng.IDirective {
        return {
            restrict: 'E',
            replace: true,
            templateUrl: 'static/templates/pagination.html'
        }
    }
}
