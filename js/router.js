import { state } from "./state.js";

function renderHomePage() {
    return `
        <section class="hero reveal visible">
            <div class="container">
                <h2>Ласкаво просимо до EduPlatform</h2>

                <p>
                    Онлайн-платформа для сучасного навчання,
                    розвитку навичок та професійного зростання.
                </p>

                <button class="btn" id="goContactsBtn">
                    Зв’язатися з нами
                </button>
            </div>
        </section>

        <section class="promo-banner reveal visible">
            <div class="container">
                <div class="promo-text">
                    Навчайся у будь-який час та у будь-якому місці.
                </div>
            </div>
        </section>

        <section class="cards-section reveal visible">
            <div class="container">
                <h2>Наші переваги</h2>

                <div class="cards">
                    <article class="card">
                        <h3>Сучасні курси</h3>

                        <p>
                            Актуальні навчальні матеріали
                            та практичні завдання.
                        </p>
                    </article>

                    <article class="card">
                        <h3>Гнучкий графік</h3>

                        <p>
                            Навчання у власному темпі.
                        </p>
                    </article>

                    <article class="card">
                        <h3>Підтримка</h3>

                        <p>
                            Допомога викладачів під час навчання.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    `;
}

function renderAboutPage() {
    return `
        <section class="content-section reveal visible">
            <div class="container">
                <h2>Про платформу</h2>

                <div class="section-text">
                    <p>
                        EduPlatform — сучасна SPA-платформа
                        для онлайн-навчання та розвитку навичок.
                    </p>

                    <ul class="feature-list">
                        <li>Інтерактивні онлайн-курси</li>
                        <li>Сучасний SPA-інтерфейс</li>
                        <li>Адаптивний дизайн</li>
                        <li>Підтримка REST API</li>
                    </ul>
                </div>
            </div>
        </section>
    `;
}

function renderContactsPage() {
    return `
        <section class="contact-section reveal visible">
            <div class="container">
                <h2>Контакти</h2>

                <form class="feedback-form" id="feedbackForm">

                    <div class="form-group">
                        <label for="name">Ім’я</label>

                        <input
                            type="text"
                            id="name"
                            value="${state.formData.name}"
                            placeholder="Введіть ім’я"
                        >

                        <span class="error-message" id="nameError"></span>
                    </div>

                    <div class="form-group">
                        <label for="email">Email</label>

                        <input
                            type="email"
                            id="email"
                            value="${state.formData.email}"
                            placeholder="Введіть email"
                        >

                        <span class="error-message" id="emailError"></span>
                    </div>

                    <div class="form-group">
                        <label for="message">Повідомлення</label>

                        <textarea
                            id="message"
                            rows="5"
                            placeholder="Введіть повідомлення"
                        >${state.formData.message}</textarea>

                        <div class="message-meta">
                            <span class="char-counter" id="charCounter">
                                ${state.formData.message.length} / 200
                            </span>
                        </div>

                        <span class="error-message" id="messageError"></span>
                    </div>

                    <div class="form-buttons">
                        <button type="submit" class="btn">
                            Надіслати
                        </button>

                        <button
                            type="button"
                            class="secondary-btn"
                            id="clearBtn"
                        >
                            Очистити
                        </button>
                    </div>

                    <div
                        class="success-message"
                        id="successMessage"
                    >
                        ${state.successMessage}
                    </div>

                </form>
            </div>
        </section>
    `;
}

function renderCoursesPage() {

    const courseTitles = [
        "JavaScript для початківців",
        "React та SPA-додатки",
        "Основи REST API",
        "HTML та CSS",
        "Node.js Backend",
        "Git та GitHub"
    ];

    const courseDescriptions = [
        "Вивчення базового синтаксису JavaScript та роботи з DOM.",
        "Створення сучасних SPA-додатків на React.",
        "Робота з fetch, JSON та HTTP-запитами.",
        "Верстка адаптивних веб-сторінок.",
        "Створення серверної частини на Node.js.",
        "Контроль версій та робота з GitHub."
    ];

    let content = "";

    if (state.apiLoading) {
        content = `
            <p class="loading-text">
                Завантаження курсів...
            </p>
        `;
    } else if (state.apiError) {
        content = `
            <p class="error-api">
                ${state.apiError}
            </p>
        `;
    } else {
        content = `
            <div class="cards api-cards">
                ${state.apiCourses.map((course, index) => `
                    <article class="card">

                        <h3>
                            ${courseTitles[index % courseTitles.length]}
                        </h3>

                        <p>
                            ${courseDescriptions[index % courseDescriptions.length]}
                        </p>

                        <p>
                            <strong>Тривалість:</strong>
                            ${course.stock} годин
                        </p>

                        <p>
                            <strong>Рейтинг:</strong>
                            ${course.rating}
                        </p>

                    </article>
                `).join("")}
            </div>
        `;
    }

    return `
        <section class="cards-section reveal visible">
            <div class="container">
                <h2>Курси програмування</h2>

                ${content}
            </div>
        </section>
    `;
}

function renderNotFoundPage() {
    return `
        <section class="content-section reveal visible">
            <div class="container">
                <h2>404</h2>

                <div class="section-text">
                    <p>Сторінку не знайдено.</p>
                </div>
            </div>
        </section>
    `;
}

export const routes = {
    "/": renderHomePage,
    "/about": renderAboutPage,
    "/contacts": renderContactsPage,
    "/courses": renderCoursesPage
};

export function getPageContent(path) {
    const renderPage = routes[path];

    if (!renderPage) {
        return renderNotFoundPage();
    }

    return renderPage();
}