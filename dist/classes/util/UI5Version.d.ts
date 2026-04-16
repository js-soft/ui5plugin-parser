export default class UI5Version {
    private readonly _version;
    private readonly _parsedVersion;
    constructor(version: string);
    private _parseVersion;
    isGreaterThan(version: UI5Version): boolean;
    isLesserThan(version: UI5Version): boolean;
    equals(version: UI5Version): boolean;
}
