import {ModalWindowUtils} from "../../utils/modalWindow-utils";
import {HttpUtils} from "../../utils/http-utils";

export class IncomingList {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;
        document.getElementById('modal-window-text').innerHTML = 'Вы действительно хотите удалить категорию?<br> Связанные доходы останутся без категории.';
        this.getIncomingCategories().then();
    }

    async getIncomingCategories() {
        const result = await HttpUtils.request('/categories/income');
        if (result.redirect) {
            return this.openNewRoute(result.redirect);
        }

        if (result.error || !result.response || (result.response && result.response.error)) {
            return alert('Ошибка при запросе категорий дохода. Ошибка: ' + result.response.message);
        }

        this.showRecords(result.response);
    }

    showRecords(categories) {
        const cardsListElement = document.getElementById('form-list-cards');
        categories.forEach(category => {
            cardsListElement.insertAdjacentHTML(
                'afterbegin',
                `<div class="form-list-card">
                <div class="title-card">${category.title}</div>
                <div class="card-actions">
                    <a href="/incoming/edit?id=${category.id}&title=${category.title}" class="button button-secondary">Редактировать</a>
                    <a href="/incoming/delete?id=${category.id}" class="button button-danger modal-window-close">Удалить</a>
                </div>
            </div>`
            );
        })

        document.querySelectorAll('.modal-window-close')
            .forEach(btn =>
                btn.addEventListener('click', ModalWindowUtils.toggleVisibilityModalWindow));
    }
}