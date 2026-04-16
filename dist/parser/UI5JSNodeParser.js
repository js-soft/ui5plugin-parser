"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UI5JSNodeParser = void 0;
const JSNodeFileReader_1 = require("../classes/parsing/util/filereader/JSNodeFileReader");
const UI5JSParser_1 = require("./UI5JSParser");
class UI5JSNodeParser extends UI5JSParser_1.UI5JSParser {
    constructor(params, packagePath) {
        super(params, packagePath);
        this.fileReader = new JSNodeFileReader_1.JSNodeFileReader(this.configHandler, this.classFactory);
        this.fileReader.setParser(this);
    }
}
exports.UI5JSNodeParser = UI5JSNodeParser;
