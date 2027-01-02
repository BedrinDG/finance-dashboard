import {ModalWindowUtils} from "../../utils/modalWindow-utils";
import {HttpUtils} from "../../utils/http-utils";

export class ExpenseList {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;
        document.getElementById('modal-window-text').innerText = 'Вы действительно хотите удалить категорию?';
        this.getExpenseCategories().then();
    }

    async getExpenseCategories() {
        const result = await HttpUtils.request('/categories/expense');
        if (result.redirect) {
            return this.openNewRoute(result.redirect);
        }

        if (result.error || !result.response || (result.response && result.response.error)) {
            return alert('Ошибка при запросе категорий расхода. Ошибка: ' + result.response.message);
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
                    <a href="/expense/edit?id=${category.id}&title=${category.title}" class="button button-secondary">Редактировать</a>
                    <a href="/expense/delete?id=${category.id}" class="button button-danger modal-window-close">Удалить</a>
                </div>
            </div>`
            );
        })

        document.querySelectorAll('.modal-window-close')
            .forEach(btn =>
                btn.addEventListener('click', ModalWindowUtils.toggleVisibilityModalWindow));
    }
}