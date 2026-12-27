export class ModalWindowUtils {

    static toggleVisibilityModalWindow() {
        const modalWindowElement = document.querySelector('.modal-window').classList;
        if (modalWindowElement.contains('closed')) {
            modalWindowElement.remove('closed');
        } else {
            modalWindowElement.add('closed');
        }
    }
}