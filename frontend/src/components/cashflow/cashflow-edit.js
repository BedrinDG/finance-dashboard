import {HttpUtils} from "../../utils/http-utils";
import config from "../../config/config";
import {ValidationUtils} from "../../utils/validation-utils";

export class CashflowEdit {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;

        this.findElement();

        const urlParams = new URLSearchParams(window.location.search);

        this.id = urlParams.get('id');
        if (!this.id) {
            return this.openNewRoute('/');
        }

        this.validations = [
            {element: this.amountOperationsElement},
            {element: this.dateOperationsElement},
            {element: this.descriptionOperationsElement},
        ];

        document.getElementById('action-edit').addEventListener('click', this.updateCategory.bind(this));

        this.showDataOperation().then()
    }

    findElement() {
        this.typeOperationsElement = document.getElementById('type')
        this.categoryOperationsElement = document.getElementById('category')
        this.amountOperationsElement = document.getElementById('amount')
        this.dateOperationsElement = document.getElementById('date')
        this.descriptionOperationsElement = document.getElementById('description')
    }

    async getCategory(flow) {
        const result = await HttpUtils.request('/categories/' + flow, 'GET', true)

        this.categories = result.response;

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

    async showDataOperation() {
        const result = await HttpUtils.request('/operations/' + this.id, 'GET', true);
        this.operationOriginalData = result.response;

        await this.getCategory(result.response.type);
        if (!!this.operationOriginalData.category) {
            this.operationOriginalData.category_id = this.categories.find(category => category.title === result.response.category).id;
            this.categoryOperationsElement.value = this.categories.find(category => category.title === result.response.category).id;
        } else {
            this.operationOriginalData.category_id = null;
            this.categoryOperationsElement.value = null;
        }

        this.typeOperationsElement.value = config.typeFlow[result.response.type].ru;
        this.typeOperationsElement.dataset.typeCategory = result.response.type;
        this.amountOperationsElement.value = result.response.amount;
        this.dateOperationsElement.value = result.response.date;
        this.descriptionOperationsElement.value = result.response.comment;
    }

    async updateCategory() {
        if (ValidationUtils.validateForm(this.validations)) {
            const changedData = {};
            changedData.type = this.typeOperationsElement.dataset.typeCategory;
            changedData.category_id = Number(this.categoryOperationsElement.value);
            changedData.amount = Number(this.amountOperationsElement.value);
            changedData.date = this.dateOperationsElement.value;
            changedData.comment = this.descriptionOperationsElement.value;

            const result = await HttpUtils.request('/operations/' + this.id, 'PUT', true, changedData);

            if (result.redirect) {
                return this.openNewRoute(result.redirect);
            }

            if (result.error || !result.response || (result.response && result.response.error)) {
                alert(result.response.message)
            }

            return this.openNewRoute('/cashflow');
        }
    }
}