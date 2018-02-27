/// <reference path="app.d.ts" />

angular.module('SearchUCFApp', ['ngMap']);

// Sevices
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);

// Controllers
angular.module('SearchUCFApp').controller('MainController', SearchUCF.Controllers.MainController);
angular.module('SearchUCFApp').controller('DirectoryController', SearchUCF.Controllers.DirectoryController);
angular.module('SearchUCFApp').controller('LocationController', SearchUCF.Controllers.LocationController);

// Directives
angular.module('SearchUCFApp').directive('directoryResults', SearchUCF.Directives.DirectoryResultsDirective);
angular.module('SearchUCFApp').directive('locationResults', SearchUCF.Directives.LocationResultsDirective);

// Filters
angular.module('SearchUCFApp').filter('formatLocation', SearchUCF.Filters.formatLocation);
angular.module('SearchUCFApp').filter('removeDashes', SearchUCF.Filters.removeDashes);
angular.module('SearchUCFApp').filter('googleMapDirections', SearchUCF.Filters.googleMapDirections);
angular.module('SearchUCFApp').filter('numToAlpha', SearchUCF.Filters.numToAlpha);

var $googleResultsContainer;

// Load Google search from hash tag
var searchCallback = function() {
    if (document.readyState == 'complete') {
        if(window.location.hash) {
            $googleResultsContainer = $('#___gcse_1');
            var hashString = window.location.hash.replace('#?q=', '');
            google.search.cse.element.getElement('two-column').execute(decodeURI(hashString));
        }
    } else {
        return google.setOnLoadCallback(searchCallback, true);
    }
};

window.__gcse = {
    callback: searchCallback
};

// Init Google Custom Search
(function() {
    var cx = '009331416013567697279:cepteg1vnaa';
    var gcse = document.createElement('script');
    gcse.type = 'text/javascript';
    gcse.async = true;
    gcse.src = 'https://cse.google.com/cse.js?cx=' + cx;
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(gcse, s);
})();

(function() {
    var $searchContainer;

    function setWindowHash() {
        window.location.hash = '?q=' + $searchContainer.find('input.gsc-input').val();
    }

    /**
    * Debounce method to pause logic until resize is complete
    */
   function debounce(func, wait) {
        var timeout;

        return function () {
          var context = this,
              args = arguments;

          var later = function () {
            timeout = null;
            func.apply(context, args);
          };

          var callNow = !timeout;
          clearTimeout(timeout);
          timeout = setTimeout(later, wait);

          if (callNow) {
            func.apply(context, args);
          }
        };
      }

    function clickSearchButton() {
        $searchContainer.find('.gsc-search-button').trigger('click');
        // debounce(() => {
        //     console.log('click the button');
        //     $searchContainer.find('.gsc-search-button').trigger('click');
        // }, 500);
    }

    function setupEventHandlers() {
        // Search input handler
        // $searchContainer.on('keyup', 'input.gsc-input', function(e) {
        //     // if enter key pressed
        //     if(e.keyCode == 13 || e.which == 13) {
        //         setWindowHash();
        //     }
        // });

        $searchContainer.on('keyup', 'input.gsc-input', function(e) {
            if($(e.target).val().length > 2) {
                $googleResultsContainer.show();
                clickSearchButton();
            } else {
                window.location.hash = '';
                $googleResultsContainer.hide();
            }
        });
        // Search button click handler
        $searchContainer.on('click', '.gsc-search-button', function() {
            setWindowHash();
        });
        // Clear search click handler
        $searchContainer.on('click', '.gsst_a', function() {
            $searchContainer.find('input.gsc-input').val('');
            setWindowHash();
        });
    }

    function util() {
        if ( ! SearchUCF.Utils.corsSupported() ) {
            SearchUCF.Config.PROXY = true;
        }

        $('#ucfhb a[href="#"]').on('click', function(e) {
            e.preventDefault();
        });
    }

    function searchInit() {
        $searchContainer = $('.search-container');
        setupEventHandlers();
        util();
    }

    $(searchInit);
})();
