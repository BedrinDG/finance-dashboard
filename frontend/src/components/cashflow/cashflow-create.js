import {HttpUtils} from "../../utils/http-utils";
import config from "../../config/config";
import {ValidationUtils} from "../../utils/validation-utils";

export class CashflowCreate {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;

        this.findElement();

        const urlParams = new URLSearchParams(window.location.search);

        this.flow = urlParams.get('flow');
        if (!this.flow) {
            return this.openNewRoute('/');
        }

        this.validations = [
            {element: this.amountOperationsElement},
            {element: this.dateOperationsElement},
            {element: this.descriptionOperationsElement},
        ];

        document.getElementById('action-create').addEventListener('click', this.createOperation.bind(this));

        this.init();
    }

    init() {
        this.typeOperationsElement.value = config.typeFlow[this.flow].ru
        this.getCategory().then()
    }

    findElement() {
        this.typeOperationsElement = document.getElementById('type')
        this.categoryOperationsElement = document.getElementById('category')
        this.amountOperationsElement = document.getElementById('amount')
        this.dateOperationsElement = document.getElementById('date')
        this.descriptionOperationsElement = document.getElementById('description')
    }

    async getCategory() {
        const result = await HttpUtils.request('/categories/' + this.flow, 'GET', true)

        if (result.redirect) {
            return this.openNewRoute(result.redirect);
        }

        if (result.error || !result.response || (result.response && result.response.error)) {
            return alert('Ошибка при запросе категорий. Ошибка: ' + result.response.message);
        }
        if (result.response.length === 0) {
            this.categoryOperationsElement.innerHTML = '<option value="null">Не найдено</option>'
        } else {
            result.response.forEach(element => {
                const optionCategoryElement = document.createElement('option');
                optionCategoryElement.setAttribute('value', element.id);
                optionCategoryElement.textContent = element.title;
                this.categoryOperationsElement.appendChild(optionCategoryElement);
            });
        }
    }

    async createOperation() {
        if (ValidationUtils.validateForm(this.validations)) {
            const data = {
                type: this.flow,
                amount: Number(this.amountOperationsElement.value),
                date: new Date(this.dateOperationsElement.value).toISOString().split('T')[0].replace('.', '-'),
                comment: this.descriptionOperationsElement.value,
                category_id: Number(this.categoryOperationsElement.value)
            }

            const result = await HttpUtils.request('/operations', 'POST', true, data)

            if (result.error || !result.response || (result.response && (!result.response.amount || !result.response.category || !result.response.comment || !result.response.date || !result.response.id || !result.response.type))) {
                return alert('Ошибка при создании операции. Ошибка: ' + result.response.message);
            }

            return this.openNewRoute('/cashflow');
        }
    }
}