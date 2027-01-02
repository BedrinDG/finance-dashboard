import {HttpUtils} from "../../utils/http-utils";
import {ValidationUtils} from "../../utils/validation-utils";

export class IncomingEdit {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;

        const urlParams = new URLSearchParams(window.location.search);

        this.categoryNameElement = document.getElementById('category-name');

        this.id = urlParams.get('id');
        this.title = urlParams.get('title');
        if (!this.id || !this.title) {
            return this.openNewRoute('/');
        }

        document.getElementById('action-create').addEventListener('click', this.updateCategory.bind(this));

        this.validations = [
            {element: this.categoryNameElement}
        ]

        this.categoryNameElement.value = this.title;
    }

    async updateCategory() {
        if (ValidationUtils.validateForm(this.validations)) {
            const changedData = {};
            if (this.categoryNameElement.value !== this.title) {
                changedData.title = this.categoryNameElement.value;
            }

            if (Object.keys(changedData).length > 0) {
                const result = await HttpUtils.request('/categories/income/' + this.id, 'PUT', true, changedData);

                if (result.redirect) {
                    return this.openNewRoute(result.redirect);
                }

                if (result.error || !result.response || (result.response && result.response.error)) {
                    return console.log('Error updating category');
                }

                return this.openNewRoute('/incoming');
            }
        }
    }
}