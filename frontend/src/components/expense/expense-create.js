import {ValidationUtils} from "../../utils/validation-utils";
import {HttpUtils} from "../../utils/http-utils";

export class ExpenseCreate {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;
        this.categoryNameElement = document.getElementById('category-name')

        this.validations = [
            {element: this.categoryNameElement}
        ]

        document.getElementById('action-create').addEventListener('click', this.createExpenseCategory.bind(this))
    }

    async createExpenseCategory() {
        if (ValidationUtils.validateForm(this.validations)) {
            const result = await HttpUtils.request('/categories/expense', 'POST', true, {
                title: this.categoryNameElement.value
            })

            if (result.error || !result.response || (result.response && (!result.response.id || !result.response.title))) {
                return alert('Ошибка при создании категории. Ошибка: ' + result.response.message);
            }

            return this.openNewRoute('/expense');
        }
    }
}