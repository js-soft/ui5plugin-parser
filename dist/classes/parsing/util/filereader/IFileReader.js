"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IFileReader = void 0;
var IFileReader;
(function (IFileReader) {
    let CacheType;
    (function (CacheType) {
        CacheType["Metadata"] = "1";
        CacheType["APIIndex"] = "2";
        CacheType["Icons"] = "3";
    })(CacheType = IFileReader.CacheType || (IFileReader.CacheType = {}));
})(IFileReader || (exports.IFileReader = IFileReader = {}));
