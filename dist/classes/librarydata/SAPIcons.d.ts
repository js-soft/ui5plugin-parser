import { IUI5Parser } from "../../parser/abstraction/IUI5Parser";
export declare class SAPIcons {
    icons: string[];
    private readonly parser;
    constructor(parser: IUI5Parser);
    preloadIcons(): Promise<void>;
    private _loadIcons;
    private _requestJSONData;
}
