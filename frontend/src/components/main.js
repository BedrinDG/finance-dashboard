import {HttpUtils} from "../utils/http-utils";
import {DatePickerService} from "../services/datepicker-service";

export class Main {
    constructor(openNewRoute) {
        this.openNewRoute = openNewRoute;

        this.incomingChartElement = document.getElementById('incoming-chart')
        this.expenseChartElement = document.getElementById('expense-chart');

        this.datePicker = null

        const periodButtonElement = document.querySelectorAll('.period-button');
        periodButtonElement.forEach(item => {
            item.addEventListener('click', (e) => {
                if (this.datePicker) {
                    this.datePicker.reset();
                }
                document.querySelector('.period-button.active')?.classList.remove('active');
                e.target.classList.add('active');
                if (e.target.dataset.period === 'interval') {
                    this.datePicker = new DatePickerService({onRangeComplete: ({dateFrom, dateTo}) => {
                        const query = `?period=interval&dateFrom=${dateFrom}&dateTo=${dateTo}`;
                        this.getOperations(query);
                    }
                })
                    ;
                } else {
                    this.getOperations(e.target.dataset.period);
                }
            })
        })

        this.getOperations().then()
    }

    async getOperations(period = '') {
        const result = await HttpUtils.request('/operations' + period, 'GET', true);
        if (result.redirect) {
            return this.openNewRoute(result.redirect);
        }

        if (result.error || !result.response || (result.response && result.response.error)) {
            return alert('Ошибка при запросе операций. Ошибка: ' + result.response.message);
        }

        this.filterData(result.response);
    }

    filterData(response) {
        let incomeData = [];
        let expenseData = [];
        response.forEach(element => {
            if (element.type === 'expense') {
                if (expenseData.length > 0) {
                    for (let i = 0; i < expenseData.length; i++) {

                        if (!element.category) {
                            element.category = 'Без категории';
                        };
                        if (expenseData[i].category === element.category) {
                            expenseData[i].amount = expenseData[i].amount + element.amount;
                            return;
                        }
                    }
                } else {
                    expenseData.push({category: element.category, amount: element.amount});
                    return;
                }
                expenseData.push({category: element.category, amount: element.amount})
            }
            //incoming type
            else {
                if (incomeData.length > 0) {
                    for (let i = 0; i < incomeData.length; i++) {
                        if (incomeData[i].category === element.category) {
                            incomeData[i].amount = incomeData[i].amount + element.amount;
                            return;
                        }
                    }
                } else {
                    incomeData.push({category: element.category, amount: element.amount});
                    return;
                }
                incomeData.push({category: element.category, amount: element.amount})
            }
        })

        this.showChart(incomeData, this.incomingChartElement)
        this.showChart(expenseData, this.expenseChartElement)

    }


    showChart(array, element) {
        const existingChart = Chart.getChart(element);
        if (existingChart) {
            existingChart.destroy();
        }

        let labels = [];
        let data = [];

        array.forEach(item => {
            labels.push(item.category);
            data.push(item.amount);
        })

        new Chart(element, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [
                    {
                        data: data,
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            },
        });
    }
}