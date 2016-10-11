/// <reference path="app.d.ts" />
angular.module('SearchUCFApp', ['ngMap']);

// Sevices
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);

// Controllers
angular.module('SearchUCFApp').controller('MainController', SearchUCF.Controllers.MainController);
angular.module('SearchUCFApp').controller('GoogleController', SearchUCF.Controllers.GoogleController);
angular.module('SearchUCFApp').controller('DirectoryController', SearchUCF.Controllers.DirectoryController);
angular.module('SearchUCFApp').controller('LocationController', SearchUCF.Controllers.LocationController);

// Directives
angular.module('SearchUCFApp').directive('searchForm', SearchUCF.Directives.SearchFormDirective);
angular.module('SearchUCFApp').directive('featuredResults', SearchUCF.Directives.FeaturedResultsDirective);
angular.module('SearchUCFApp').directive('searchResults', SearchUCF.Directives.SearchResultsDirective);
angular.module('SearchUCFApp').directive('directoryResults', SearchUCF.Directives.DirectoryResultsDirective);
angular.module('SearchUCFApp').directive('locationResults', SearchUCF.Directives.LocationResultsDirective);

angular.module('SearchUCFApp').directive('loading', SearchUCF.Directives.LoadingDirective);
angular.module('SearchUCFApp').directive('noResults', SearchUCF.Directives.NoResultsDirective);
angular.module('SearchUCFApp').directive('moreResults', SearchUCF.Directives.MoreResultsDirective);
angular.module('SearchUCFApp').directive('pagination', SearchUCF.Directives.PaginationDirective);

// Filters
angular.module('SearchUCFApp').filter('formatLocation', SearchUCF.Filters.formatLocation);
angular.module('SearchUCFApp').filter('removeDashes', SearchUCF.Filters.removeDashes);   
angular.module('SearchUCFApp').filter('googleMapDirections', SearchUCF.Filters.googleMapDirections);
angular.module('SearchUCFApp').filter('numToAlpha', SearchUCF.Filters.numToAlpha);

window.onload = () => {
    if ( SearchUCF.Utils.isIE7or8() ) {
        var fbc = document.getElementById('fallback-content'),
            fbca = document.getElementById('fallback-anchor');

        var q = SearchUCF.Utils.getQueryParam('q');

        fbca.href = 'https://www.google.com/search?hl=en&as_q=' + q + '&as_epq=&as_oq=&as_eq=&as_nlo=&as_nhi=&lr=&cr=&as_qdr=all&as_sitesearch=ucf.edu&as_occt=any&safe=images&as_filetype=&as_rights='
        fbc.className = '';
    }

    if ( ! SearchUCF.Utils.corsSupported() ) {
        SearchUCF.Config.PROXY = true;
    }

    setTimeout( function() {
        $('#search-query').attr('placeholder', SearchUCF.Utils.getPlaceholder());
    }, 50);

    $('#ucfhb a[href="#"]').on('click', function(e) {
        e.preventDefault();
    });
};
