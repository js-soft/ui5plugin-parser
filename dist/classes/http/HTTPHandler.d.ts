import { AxiosRequestConfig } from "axios";
import { IParserConfigHandler } from "../config/IParserConfigHandler";
export declare class HTTPHandler {
    private readonly configHandler;
    private static readonly _requests;
    constructor(configHandler: IParserConfigHandler);
    get(uri: string, options?: AxiosRequestConfig): Promise<any>;
    static get(uri: string, options?: AxiosRequestConfig): Promise<any>;
}
