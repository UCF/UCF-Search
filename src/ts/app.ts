/// <reference path="app.d.ts" />
angular.module('SearchUCFApp', []);
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);
angular.module('SearchUCFApp').controller('SearchController', SearchUCF.Controllers.SearchController);
angular.module('SearchUCFApp').filter("asHtml", SearchUCF.Filters.asHtml);
