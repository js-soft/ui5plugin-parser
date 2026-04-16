"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmptyJSClass = void 0;
const AbstractBaseClass_1 = require("../AbstractBaseClass");
class EmptyJSClass extends AbstractBaseClass_1.AbstractBaseClass {
    constructor(className, parser) {
        super(className, parser);
        this.classExists = false;
    }
}
exports.EmptyJSClass = EmptyJSClass;
