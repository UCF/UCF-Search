/// <reference path="../app.d.ts" />
module SearchUCF.Searches {
    
    import Config = SearchUCF.Config;
    
    export enum SearchType {
        GOOGLE,
        DIRECTORY,
        LOCATION
    }
    
    export class SearchObject {
        params: any;
        success: Function;
        error: Function;
        type: SearchType;
        url: string;
        
        constructor(params: any, success: Function, error: Function, searchType: SearchType, url: string) {
            this.params = params;
            this.success = success;
            this.error = error;
            this.type = searchType;
            this.url = url;
        }
    }
    
    export interface IGoogleSearch {
        params: {
            q: string;
            cx?: string;
            key?: string;
            start?: number;
            dateRestrict?: string;
            exactTerms?: string;
            excludeTerms?: string;
            num?: string;
            relatedSite?: string;
            siteSearch?: string;
        }
        success: Function;
        error: Function;
    }
    
    export class GoogleSearch extends SearchObject {
        constructor(object: IGoogleSearch) {
            super(object.params, object.success, object.error, SearchType.GOOGLE, Config.GOOGLE_SEARCH_API);
            this.params.cx = this.params.cx ? this.params.cx : Config.GSS_KEY;
            this.params.key = this.params.key ? this.params.key : Config.GOOGLE_API_KEY;
        }
        
        combineQueryArgs(queryArgs: any): GoogleSearch {
            if (queryArgs.siteSearch) {
                this.params.siteSearch = queryArgs.siteSearch;
            }
            
            return this;
        }
    }
    
    export interface IDirectorySearch {
        params: {
            search: string;
        }
        success: Function;
        error: Function;
    }
    
    export class DirectorySearch extends SearchObject {
        constructor(object: IDirectorySearch) {
            super(object.params, object.success, object.error, SearchType.DIRECTORY, Config.SEARCH_SERVICE_URL);
        }
    }
    
    export interface ILocationSearch {
        params: {
            q: string;
        }
        success: Function;
        error: Function;
    }
    
    export class LocationSearch extends SearchObject {
        constructor(object: ILocationSearch) {
            super(object.params, object.success, object.error, SearchType.LOCATION, Config.LOCATIONS_SEARCH_URL);
        }
    }
}
