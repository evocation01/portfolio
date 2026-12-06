import { t, type Dictionary } from "intlayer";

const loginContent = {
    key: "login",
    content: {
        title: t({
            en: "Login",
            tr: "Giriş Yap",
        }),
        description: t({
            en: "Enter your email and password to access the admin panel.",
            tr: "Yönetici paneline erişmek için e-postanızı ve şifrenizi girin.",
        }),
        emailLabel: t({
            en: "Email",
            tr: "E-posta",
        }),
        passwordLabel: t({
            en: "Password",
            tr: "Şifre",
        }),
        loginButton: t({
            en: "Login",
            tr: "Giriş Yap",
        }),
        backToHome: t({
            en: "Back to homepage",
            tr: "Anasayfaya dön",
        }),
    },
} satisfies Dictionary;

export default loginContent;
