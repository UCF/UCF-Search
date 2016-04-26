/// <reference path="app.d.ts" />
var searchUCFApp = angular.module('SearchUCFApp', []);

searchUCFApp.service('SearchService', ['$http', '$location', ($http, $location) =>
    new SearchUCF.Services.SearchService($http, $location)]);

searchUCFApp.controller('SearchController', ['$scope', '$location', 'SearchService', ($scope, $location, SearchService) => 
    new SearchUCF.Controllers.SearchController($scope, $location, SearchService)]);
    
