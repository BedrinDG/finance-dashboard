const host = 'http://localhost:3000';

const config = {
    host: host,
    api: host + '/api',
    typeFlow: {
        expense: {
            en: 'expense',
            ru: 'Расход'
        },
        income: {
            en: 'income',
            ru: 'Доход'
        }
    }
}

export default config;