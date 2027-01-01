export class DatePickerService {
    constructor({onRangeComplete}) {
        this.fromInput = document.getElementById('date-from');
        this.fromText = document.getElementById('date-from-text');
        this.toInput = document.getElementById('date-to');
        this.toText = document.getElementById('date-to-text');
        this.onRangeComplete = onRangeComplete;

        this.dateFrom = null;
        this.dateTo = null;

        if (this.fromInput && this.toInput) {
            this.init();
        }
    }

    init() {
        this.bindTrigger(this.fromInput, this.fromText, (isoDate) => {
            this.dateFrom = isoDate;
            this.toInput.min = isoDate;
            this.checkAndNotify();
        });

        this.bindTrigger(this.toInput, this.toText, (isoDate) => {
            this.dateTo = isoDate;
            this.fromInput.max = isoDate;
            this.checkAndNotify();
        });
    }

    bindTrigger(input, textElement, onSelect) {
        input.addEventListener('change', (e) => {
            const isoDate = e.target.value;
            if (!isoDate) return;

            textElement.textContent = this.formatDisplayDate(isoDate);
            onSelect(isoDate);
        });
    }

    formatDisplayDate(isoDate) {
        const [year, month, day] = isoDate.split('-');
        return `${day}.${month}.${year}`;
    }

    checkAndNotify() {

        console.log('Проверка дат:', {
            dateFrom: this.dateFrom,
            dateTo: this.dateTo,
            callbackType: typeof this.onRangeComplete
        })
        if (this.dateFrom && this.dateTo && typeof this.onRangeComplete === 'function') {
            this.onRangeComplete({
                dateFrom: this.dateFrom,
                dateTo: this.dateTo
            });
        }
    }

    reset() {
        this.dateFrom = null;
        this.dateTo = null;
        this.fromInput.value = '';
        this.toInput.value = '';
        this.fromInput.removeAttribute('max');
        this.toInput.removeAttribute('min');
        this.fromText.textContent = 'Дата';
        this.toText.textContent = 'Дата';
    }
}