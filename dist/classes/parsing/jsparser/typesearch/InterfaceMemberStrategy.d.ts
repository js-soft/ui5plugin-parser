import { IFieldsAndMethods } from "../../ui5class/factory/IClassFactory";
import { TextDocument } from "../../util/textdocument/TextDocument";
import { FieldPropertyMethodGetterStrategy } from "./abstraction/FieldPropertyMethodGetterStrategy";
export declare class InterfaceMemberStrategy extends FieldPropertyMethodGetterStrategy {
    getFieldsAndMethods(document: TextDocument, position: number): IFieldsAndMethods | undefined;
}
