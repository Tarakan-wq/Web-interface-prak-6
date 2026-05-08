import {
    state,
    subscribe,
    setState,
    updateFormField,
    addApplication,
    clearSuccessMessage,
    normalizePath
} from "./state.js";

import { getPageContent } from "./router.js";

import { fetchCourses } from "./api.js";

const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

const MAX_MESSAGE_LENGTH = 200;

function renderApp() {
    const app = document.getElementById("app");

    app.innerHTML = getPageContent(state.currentPage);

    updateActiveNavLink();

    bindGlobalEvents();

    if (state.currentPage === "/contacts") {
        bindFormEvents();
    }
}

function updateActiveNavLink() {
    const links = document.querySelectorAll("[data-link]");

    links.forEach(link => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === state.currentPage) {
            link.classList.add("active-link");
        }
    });
}

async function loadCourses() {
    try {
        setState({
            apiLoading: true,
            apiError: ""
        });

        const courses = await fetchCourses();

        setState({
            apiCourses: courses,
            apiLoading: false
        });

    } catch (error) {

        setState({
            apiError: "Не вдалося завантажити дані з API.",
            apiLoading: false
        });

    }
}

function bindGlobalEvents() {

    const links = document.querySelectorAll("[data-link]");

    links.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const path = link.getAttribute("href");

            window.location.hash = path;

            setState({
                currentPage: path,
                successMessage: ""
            });

            if (path === "/courses") {
                loadCourses();
            }

        });

    });

    const goContactsBtn = document.getElementById("goContactsBtn");

    if (goContactsBtn) {

        goContactsBtn.addEventListener("click", () => {

            window.location.hash = "/contacts";

            setState({
                currentPage: "/contacts",
                successMessage: ""
            });

        });

    }
}

function bindFormEvents() {

    const feedbackForm = document.getElementById("feedbackForm");

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const messageInput = document.getElementById("message");

    const clearBtn = document.getElementById("clearBtn");

    const charCounter = document.getElementById("charCounter");

    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");

    function showError(input, errorElement, message) {
        input.classList.add("input-error");

        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove("input-error");

        errorElement.textContent = "";
    }

    function validateName() {

        const value = nameInput.value.trim();

        if (value === "") {
            showError(nameInput, nameError, "Будь ласка, введіть ім’я.");

            return false;
        }

        if (value.length < 2) {

            showError(
                nameInput,
                nameError,
                "Ім’я повинно містити щонайменше 2 символи."
            );

            return false;
        }

        clearError(nameInput, nameError);

        return true;
    }

    function validateEmail() {

        const value = emailInput.value.trim();

        if (value === "") {

            showError(
                emailInput,
                emailError,
                "Будь ласка, введіть email."
            );

            return false;
        }

        if (!EMAIL_PATTERN.test(value)) {

            showError(
                emailInput,
                emailError,
                "Введіть коректний email."
            );

            return false;
        }

        clearError(emailInput, emailError);

        return true;
    }

    function validateMessage() {

        const value = messageInput.value.trim();

        if (value === "") {

            showError(
                messageInput,
                messageError,
                "Будь ласка, введіть повідомлення."
            );

            return false;
        }

        if (value.length < 10) {

            showError(
                messageInput,
                messageError,
                "Повідомлення має містити щонайменше 10 символів."
            );

            return false;
        }

        clearError(messageInput, messageError);

        return true;
    }

    nameInput.addEventListener("input", (event) => {

        updateFormField("name", event.target.value);

        validateName();

        successMessage.textContent = "";
    });

    emailInput.addEventListener("input", (event) => {

        updateFormField("email", event.target.value);

        validateEmail();

        successMessage.textContent = "";
    });

    messageInput.addEventListener("input", (event) => {

        let value = event.target.value;

        if (value.length > MAX_MESSAGE_LENGTH) {
            value = value.slice(0, MAX_MESSAGE_LENGTH);

            event.target.value = value;
        }

        updateFormField("message", value);

        charCounter.textContent =
            `${value.length} / ${MAX_MESSAGE_LENGTH}`;

        validateMessage();

        successMessage.textContent = "";
    });

    clearBtn.addEventListener("click", () => {

        setState({
            formData: {
                name: "",
                email: "",
                message: ""
            },

            successMessage: ""
        });

    });

    feedbackForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const isNameValid = validateName();

        const isEmailValid = validateEmail();

        const isMessageValid = validateMessage();

        if (
            isNameValid &&
            isEmailValid &&
            isMessageValid
        ) {

            addApplication({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            });

        } else {

            clearSuccessMessage();

            successMessage.textContent = "";

        }

    });
}

window.addEventListener("hashchange", () => {

    const path = normalizePath(
    window.location.hash.slice(1) || "/"
);

    setState({
        currentPage: path,
        successMessage: ""
    });

    if (path === "/courses") {
        loadCourses();
    }

});

subscribe(renderApp);

if (state.currentPage === "/courses") {
    loadCourses();
}

renderApp();
