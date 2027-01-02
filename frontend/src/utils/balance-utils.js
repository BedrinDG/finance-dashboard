import {HttpUtils} from "../utils/http-utils";

export class BalanceUtils {
    static async getBalance() {
        const result = await HttpUtils.request('/balance', 'GEt', true)

        if (result.error || !result.response || (result.response && result.response.error)) {
            return alert('Ошибка при запросе баланса. Ошибка: ' + result.response.message);
        }
        return result.response.balance;
    }
}