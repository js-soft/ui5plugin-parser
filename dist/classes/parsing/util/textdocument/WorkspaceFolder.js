"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceFolder = void 0;
const AbstractFileReader_1 = require("../filereader/AbstractFileReader");
class WorkspaceFolder {
    constructor(fsPath) {
        this.fsPath = (0, AbstractFileReader_1.toNative)(fsPath);
    }
}
exports.WorkspaceFolder = WorkspaceFolder;
