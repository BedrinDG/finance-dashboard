import {IncomingList} from "./components/incoming/incoming-list";
import {ExpenseList} from "./components/expense/expense-list";
import {Login} from "./components/auth/login";
import {CashflowList} from "./components/cashflow/cashflow-list";
import {SignUp} from "./components/auth/sign-up";
import {AuthUtils} from "./utils/auth-utils";
import {Logout} from "./components/auth/logout";
import {Main} from "./components/main";
import {FileUtils} from "./utils/file-utils";
import {IncomingCreate} from "./components/incoming/incoming-create";
import {IncomingEdit} from "./components/incoming/incoming-edit";
import {IncomingDelete} from "./components/incoming/incoming-delete";
import {ExpenseCreate} from "./components/expense/expense-create";
import {ExpenseEdit} from "./components/expense/expense-edit";
import {ExpenseDelete} from "./components/expense/expense-delete";
import {CashflowCreate} from "./components/cashflow/cashflow-create";
import {CashflowEdit} from "./components/cashflow/cashflow-edit";
import {CashflowDelete} from "./components/cashflow/cashflow-delete";
import {BalanceUtils} from "./utils/balance-utils";

export class Router {
    constructor() {
        this.titlePageElement = document.getElementById('title');
        this.contentPageElement = document.getElementById('content');
        this.userInfo = null;

        this.initEvents();

        this.routes = [
            //Роут основной страницы
            {
                route: '/',
                title: 'Главная',
                filePathTemplate: '/templates/pages/main.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new Main(this.openNewRoute.bind(this))
                },
                scripts: ['chart.js'],
            },
            //Роут страницы 404
            {
                route: '/404',
                title: 'Страница не найдена',
                filePathTemplate: '/templates/pages/404.html',
            },
            //Роуты авторизации
            {
                route: '/login',
                title: 'Авторизация',
                filePathTemplate: '/templates/pages/auth/login.html',
                load: () => {
                    new Login(this.openNewRoute.bind(this))
                }
            },
            {
                route: '/signup',
                title: 'Регистрация',
                filePathTemplate: '/templates/pages/auth/sign-up.html',
                load: () => {
                    new SignUp(this.openNewRoute.bind(this))
                }
            },
            {
                route: '/logout',
                load: () => {
                    new Logout(this.openNewRoute.bind(this))
                }
            },
            //Роуты доходов
            {
                route: '/incoming',
                title: 'Категории доходов',
                filePathTemplate: '/templates/pages/incoming/list.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new IncomingList(this.openNewRoute.bind(this));
                },
            },
            {
                route: '/incoming/create',
                title: 'Создание категории доходов',
                filePathTemplate: '/templates/pages/incoming/create.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new IncomingCreate(this.openNewRoute.bind(this));
                },
            },
            {
                route: '/incoming/edit',
                title: 'Редактирование категории доходов',
                filePathTemplate: '/templates/pages/incoming/edit.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new IncomingEdit(this.openNewRoute.bind(this));
                },
            },
            {
                route: '/incoming/delete',
                load: () => {
                    new IncomingDelete(this.openNewRoute.bind(this));
                },
            },
            //Роуты расходов
            {
                route: '/expense',
                title: 'Категории расходов',
                filePathTemplate: '/templates/pages/expense/list.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new ExpenseList(this.openNewRoute.bind(this));
                }
            },
            {
                route: '/expense/create',
                title: 'Создание категории расходов',
                filePathTemplate: '/templates/pages/expense/create.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new ExpenseCreate(this.openNewRoute.bind(this));
                },
            },
            {
                route: '/expense/edit',
                title: 'Редактирование категории расходов',
                filePathTemplate: '/templates/pages/expense/edit.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new ExpenseEdit(this.openNewRoute.bind(this))
                },
            },
            {
                route: '/expense/delete',
                load: () => {
                    new ExpenseDelete(this.openNewRoute.bind(this));
                },
            },
            //Роуты доходов/расходов
            //ToDo: Предусмотреть ивенты для кнопок доходы/расходы:
            // 1. При нажатии вносились изменения в название title
            // 2. Автоматически выбирался тип в поле "Тип" при создании
            // 3. При удалении и редактировании предусматривался какой тип удаляется/редактируется (доход/расход)
            {
                route: '/cashflow',
                title: 'Доходы & Расходы',
                filePathTemplate: '/templates/pages/cashflow/list.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new CashflowList(this.openNewRoute.bind(this));
                }
            },
            {
                route: '/cashflow/create',
                title: 'Создание',
                filePathTemplate: '/templates/pages/cashflow/create.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new CashflowCreate(this.openNewRoute.bind(this));
                },
            },
            {
                route: '/cashflow/edit',
                title: 'Редактирование',
                filePathTemplate: '/templates/pages/cashflow/edit.html',
                useLayout: '/templates/layout.html',
                load: () => {
                    new CashflowEdit(this.openNewRoute.bind(this))
                },
            },
            {
                route: '/cashflow/delete',
                load: () => {
                    new CashflowDelete(this.openNewRoute.bind(this));
                },
            }
        ];
    }

    initEvents() {
        if (window.location.pathname.includes('delete')) {
            const url = new URL(window.location.href);
            url.pathname = url.pathname.replace(/\/delete\/?$/, '');
            url.search = '';
            history.pushState(null, '', url);
        }

        window.addEventListener('DOMContentLoaded', this.activateRoute.bind(this));
        window.addEventListener('popstate', this.activateRoute.bind(this));
        document.addEventListener('click', this.clickHandler.bind(this));
    };

    async openNewRoute(url) {
        const currentRoute = window.location.pathname;
        history.pushState(null, '', url);
        await this.activateRoute(null, currentRoute);
    }

    async clickHandler(e) {
        let element = null;

        const logoutMenuElement = document.querySelector('.logout-menu');

        if (e.target.nodeName === 'A') {
            element = e.target
        } else if (e.target.parentNode.nodeName === 'A') {
            element = e.target.parentNode
        }else if (e.target.parentNode.parentNode.nodeName === 'A') {
            element = e.target.parentNode.parentNode
        } else if (e.target.closest('#wrapper-action')) {
            const list = document.querySelector('.wrapper');
            if (list) {
                list.classList.toggle('active-list');
            }
            return;
        } else if (e.target.closest('#profile-name')) {
            if (logoutMenuElement) {
                logoutMenuElement.classList.toggle('show-menu');
                return;
            }
        }

        if (element) {
            e.preventDefault();

            const currentRoute = window.location.pathname;
            const url = element.href.replace(window.location.origin, '');

            if (!url || (currentRoute === url.replace('#', '')) || url.startsWith('javascript:void(0)')) {
                return false;
            }
            await this.openNewRoute(url);
        }
    }

    async activateRoute(e, oldRoute = null) {
        if (oldRoute) {
            const currentRoute = this.routes.find(item => item.route === oldRoute);

            if (currentRoute.scripts && currentRoute.scripts.length > 0) {
                currentRoute.scripts.forEach(script => {
                    document.querySelector(`script[src='/js/${script}']`).remove();
                })
            }
        }

        const urlRoute = window.location.pathname;
        const newRoute = this.routes.find(item => item.route === urlRoute);

        if (newRoute) {
            if (newRoute.scripts && newRoute.scripts.length > 0) {
                for (const script of newRoute.scripts) {
                    await FileUtils.loadPageScript('/js/' + script);
                }
            }

            if (newRoute.title) {
                this.titlePageElement.innerText = newRoute.title;
            }

            if (newRoute.filePathTemplate) {
                let contentBlock = this.contentPageElement
                if (newRoute.useLayout) {
                    this.contentPageElement.innerHTML = await fetch(newRoute.useLayout).then(response => response.text())
                    contentBlock = document.getElementById('content-layout');

                    this.profileNameElement = document.getElementById('profile-name');
                    if (!this.userInfo) {
                        let userInfo = AuthUtils.getAuthInfo(AuthUtils.userInfoTokenKey)
                        if (userInfo) {
                            userInfo = JSON.parse(userInfo)
                            if (userInfo.name) {
                                this.userInfo = userInfo.name
                            }
                        }
                    }
                    this.profileNameElement.innerText = this.userInfo
                    document.getElementById('balance').innerText = await BalanceUtils.getBalance();

                    this.activateMenuItem(newRoute);
                }
                contentBlock.innerHTML = await fetch(newRoute.filePathTemplate).then(response => response.text());

            }

            if (newRoute.route.includes('/expense') || newRoute.route.includes('/incoming')) {
                document.querySelector('.wrapper').classList.toggle('active-list');
            }

            if (newRoute.load && typeof newRoute.load === 'function') {
                newRoute.load();
            }

        } else {
            console.log('No route found.');
            history.pushState(null, '', '/404');
            await this.activateRoute();
        }
    }

    activateMenuItem(route) {
        document.querySelectorAll('.sidebar-menu__item a').forEach(item => {
            const href = item.getAttribute('href');
            if ((route.route.includes(href) && href !== '/') || (route.route === '/' && href === '/')) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        })
    }
}