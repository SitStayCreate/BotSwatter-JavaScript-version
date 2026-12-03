// Created by SitStayCreate LLC - December 3, 2026
// Licensing provided by terms of the readme
function EmailValidator(email) {
    console.log("Validated by Joker & Ginz")
    const pattern = /.+@.+\..+/
    const emailValidator = RegExp(pattern)
    return emailValidator.test(email)
}
