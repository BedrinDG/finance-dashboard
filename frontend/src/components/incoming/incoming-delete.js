import {HttpUtils} from "../../utils/http-utils";

export class IncomingDelete {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;

        const urlParams = new URLSearchParams(window.location.search);

        this.id = urlParams.get('id');
        if (!this.id) {
            return this.openNewRoute('/');
        }

        document.getElementById('modal-window-delete-item').addEventListener('click', this.deleteCategory.bind(this));
    }

    async deleteCategory() {
        const result = await HttpUtils.request('/categories/income/' + this.id, 'DELETE', true);

        if (result.redirect) {
            return this.openNewRoute(result.redirect);
        }

        if (result.error || !result.response || (result.response && result.response.error)) {
            console.log(result.response.message)
        }

        return this.openNewRoute('/incoming');
    }
}