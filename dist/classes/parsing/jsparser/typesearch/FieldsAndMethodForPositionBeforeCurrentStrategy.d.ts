import { IUI5Parser } from "../../../../parser/abstraction/IUI5Parser";
import { AbstractCustomClass } from "../../ui5class/AbstractCustomClass";
import { IFieldsAndMethods } from "../../ui5class/factory/IClassFactory";
import { TextDocument } from "../../util/textdocument/TextDocument";
import { ISyntaxAnalyser } from "../ISyntaxAnalyser";
import { FieldPropertyMethodGetterStrategy as FieldMethodGetterStrategy } from "./abstraction/FieldPropertyMethodGetterStrategy";
export declare class FieldsAndMethodForPositionBeforeCurrentStrategy extends FieldMethodGetterStrategy {
    private readonly syntaxAnalyser;
    constructor(syntaxAnalyser: ISyntaxAnalyser, parser: IUI5Parser<AbstractCustomClass>);
    getFieldsAndMethods(document: TextDocument, position: number): IFieldsAndMethods | undefined;
    destructureFieldsAndMethodsAccordingToMapParams(className: string): IFieldsAndMethods | undefined;
    private _getCorrespondingObject;
    getClassNameOfTheVariableAtPosition(className: string, position: number): string | undefined;
    acornGetClassName(className: string, position: number, clearStack?: boolean, checkForLastPosition?: boolean): string | undefined;
    getStackOfNodesForPosition(className: string, position: number, checkForLastPosition?: boolean): any[];
    private _generateStackOfNodes;
}
