"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldPropertyMethodGetterStrategy = void 0;
class FieldPropertyMethodGetterStrategy {
    constructor(parser) {
        this.parser = parser;
    }
    _filterFieldsAndMethodsAccordingToAccessLevelModifiers(fieldsAndMethods, visibility = ["public"]) {
        if (fieldsAndMethods?.fields) {
            fieldsAndMethods.fields = fieldsAndMethods.fields.filter(field => visibility.includes(field.visibility));
            if (visibility.includes("private")) {
                fieldsAndMethods.fields = fieldsAndMethods.fields.filter(field => field.visibility !== "private" || field.owner === fieldsAndMethods.className);
            }
        }
        if (fieldsAndMethods?.methods) {
            fieldsAndMethods.methods = fieldsAndMethods.methods.filter(method => visibility.includes(method.visibility));
            if (visibility.includes("private")) {
                fieldsAndMethods.methods = fieldsAndMethods.methods.filter(method => method.visibility !== "private" || method.owner === fieldsAndMethods.className);
            }
        }
    }
}
exports.FieldPropertyMethodGetterStrategy = FieldPropertyMethodGetterStrategy;
