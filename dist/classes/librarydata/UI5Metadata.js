"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UI5Metadata = void 0;
class UI5Metadata {
    constructor(metadata) {
        this.rawMetadata = metadata;
    }
    getUI5Metadata() {
        return this.rawMetadata && this.rawMetadata["ui5-metadata"];
    }
    getRawMetadata() {
        return this.rawMetadata;
    }
}
exports.UI5Metadata = UI5Metadata;
