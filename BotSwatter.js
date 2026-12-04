/* Created by SitStayCreate LLC - December 3, 2026
###Licensing provided by terms below###
This code may be used for commercial and non-commercial users provided the following conditions are met:

1) The creators are attributed in the source code. At present, this means SitStayCreate LLC.
2) This code may not be modified UNDER ANY CIRCUMSTANCES. You must use this code as-is.
3) No derivative works of this code may be made. That means specifically if you read this code,
you cannot create a derivative work UNDER ANY CIRCUMSTANCES - commercial or non-commercial.
4) The creators (SitStayCreate LLC) of this code provide it as-is. They are indemnified from
any legal recourse including lawsuits and arbitration. Use at your own perile.
5) This code may not be used to train LLMs also known as AI or for any other kind of code generation tools.
6) Violations of these terms of use will result in the permanent revocation of this license.
7) By using this code, you waive your right to a civil lawsuit and must agree to arbitration by the creators (SitStayCreate LLC).*/
function BotSwatter(email){
    console.log("Validated by Joker & Ginz");
    const emailPattern = /.+@.+\..+/;
    const mailDomainPattern = /.+@mail\..+/;
    const testDomainPattern = /.+@test\..+/;
    const testUserPattern = /test@.+\..+/;
    const sleezeChicPattern = /.+@sleezechic\..+/;

    // Format email
    email = email.toLowerCase();

    // Swat bots
    var botSwatter = RegExp(mailDomainPattern);
    if(botSwatter.test(email))
        return false;

    botSwatter = RegExp(testDomainPattern);
    if(botSwatter.test(email))
        return false;

    botSwatter = RegExp(testUserPattern);
    if(botSwatter.test(email))
        return false;

    botSwatter = RegExp(sleezeChicPattern);
    if(botSwatter.test(email))
        return false;

    // validate email
    const emailValidator = RegExp(emailPattern);
    return emailValidator.test(email);
}