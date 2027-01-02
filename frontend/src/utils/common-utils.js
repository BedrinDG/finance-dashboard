import config from "../config/config";

export class CommonUtils {
    static getTypeFlow(type) {
        let typeHtml = null;
        switch (type) {
            case config.typeFlow.expense.en:
                typeHtml ='<span class="">расход</span>'
                break;
            case config.typeFlow.income.en:
                typeHtml ='<span class="">доход</span>'
                break;
            default:
                typeHtml = '<span class="">unknow</span>'
        }

        return typeHtml;
    }

    static
}