/// <reference path="typings/tsd.d.ts" />
module ucf_search {
    export class SearchApp {
        constructor() {
            console.log('Hello World!');
        }
    }
}

$(document).ready(function() {
   var search = new ucf_search.SearchApp(); 
});
