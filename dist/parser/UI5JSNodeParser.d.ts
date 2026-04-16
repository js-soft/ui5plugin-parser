import { CustomJSClass } from "../classes/parsing/ui5class/js/CustomJSClass";
import { IFileReader } from "../classes/parsing/util/filereader/IFileReader";
import { UI5JSParser } from "./UI5JSParser";
import { IConstructorParams } from "./abstraction/IUI5Parser";
export declare class UI5JSNodeParser extends UI5JSParser {
    readonly fileReader: IFileReader;
    constructor(params: IConstructorParams<CustomJSClass>, packagePath?: string);
}
