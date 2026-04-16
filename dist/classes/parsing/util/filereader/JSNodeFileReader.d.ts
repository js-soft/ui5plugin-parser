import { JSFileReader } from "./JSFileReader";
export declare class JSNodeFileReader extends JSFileReader {
    convertClassNameToFSPath(className: string, isController?: boolean, isFragment?: boolean, isView?: boolean, isFolder?: boolean): string | undefined;
    protected _readAllJSFiles(): void;
    getAllJSClassNamesFromProject(): string[];
}
