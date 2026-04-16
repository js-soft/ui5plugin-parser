import { IUI5Parser } from "../../../../../parser/abstraction/IUI5Parser";
import { AbstractCustomClass } from "../../../ui5class/AbstractCustomClass";
import { IFieldsAndMethods } from "../../../ui5class/factory/IClassFactory";
import { TextDocument } from "../../../util/textdocument/TextDocument";
export declare abstract class FieldPropertyMethodGetterStrategy {
    protected readonly parser: IUI5Parser<AbstractCustomClass>;
    constructor(parser: IUI5Parser<AbstractCustomClass>);
    abstract getFieldsAndMethods(document: TextDocument, position: number): IFieldsAndMethods | undefined;
    protected _filterFieldsAndMethodsAccordingToAccessLevelModifiers(fieldsAndMethods: IFieldsAndMethods, visibility?: string[]): void;
}
