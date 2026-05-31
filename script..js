const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});

const trackBtn = document.getElementById("trackBtn");
const trackInput = document.getElementById("trackInput");
const trackResult = document.getElementById("trackResult");

trackBtn.addEventListener("click", function () {
    const trackingNumber = trackInput.value.trim();

    if (trackingNumber === "") {
        trackResult.textContent = "Пожалуйста, введите трек-номер.";
        trackResult.style.color = "#d62828";
    } else {
        trackResult.textContent = "Посылка найдена. Статус: в пути.";
        trackResult.style.color = "#1b8918";
    }
});

const registerForm = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    formMessage.classList.remove("success", "error");

    if (name === "" || phone === "" || email === "" || password === "" || confirmPassword === "") {
        formMessage.textContent = "Заполните все поля.";
        formMessage.classList.add("error");
        return;
    }

    if (!email.includes("@")) {
        formMessage.textContent = "Введите правильный email.";
        formMessage.classList.add("error");
        return;
    }

    if (password.length < 6) {
        formMessage.textContent = "Пароль должен быть минимум 6 символов.";
        formMessage.classList.add("error");
        return;
    }

    if (password !== confirmPassword) {
        formMessage.textContent = "Пароли не совпадают.";
        formMessage.classList.add("error");
        return;
    }

    const user = {
        name: name,
        phone: phone,
        email: email,
        password: password
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));

    formMessage.textContent = "Регистрация успешно завершена!";
    formMessage.classList.add("success");

    registerForm.reset();
});