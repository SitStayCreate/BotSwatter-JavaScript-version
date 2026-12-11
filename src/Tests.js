/* Created by SitStayCreate LLC - December 4, 2026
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

import {BotSwatter} from "./BotSwatter.js";

function blackListTest(result){
    if(result){
        console.log("failed");
    } else {
        console.log("passed");
    }
}

function whiteListTest(result){
    if(result){
        console.log("passed")
    } else {
        console.log("failed")
    }
}

function emailFormatTest(result){
    if(result){
        console.log("failed")
    } else {
        console.log("passed")
    }
}

// Test email formatting
console.log("\nTest email formatting\n");
console.log("Assert: Passed\n");
emailFormatTest(BotSwatter("Joker"));
emailFormatTest(BotSwatter("Joker@gmail"));
emailFormatTest(BotSwatter("gmail.com"));

// Test blacklisted users
console.log("\nTest blacklisted users\n");
console.log("Assert: Passed\n");
blackListTest(BotSwatter("test@gmail.com"));
blackListTest(BotSwatter("user@gmail.com"));
blackListTest(BotSwatter("coolbot33"))
blackListTest(BotSwatter("robot"))
blackListTest(BotSwatter("bot33"))

// Test blacklisted pairs
console.log("\nTest blacklisted pairs\n")
console.log("Assert: Passed\n");
blackListTest(BotSwatter("Joker@mail.com"));
blackListTest(BotSwatter("Ginz@test.com"));
blackListTest(BotSwatter("Joker@sleezechic.com"));

// Test whitelisted Pairs
console.log("\nTest whiteListed Pairs\n")
console.log("Assert: Passed\n");
whiteListTest(BotSwatter("Joker@gmail.com"));
whiteListTest(BotSwatter("Ginz@hotmail.co.uk"));
whiteListTest(BotSwatter("Joker@hotmail.fr"));
whiteListTest(BotSwatter("Ginz@orange.fr"));

// Test whitelisted TLDs
console.log("\nTest whitelisted TLDs\n")
console.log("Assert: Passed\n");
whiteListTest(BotSwatter("Joker@gmail.com"));
whiteListTest(BotSwatter("Ginz@hotmail.co.uk"));
console.log("\nAssert: Failed\n");
whiteListTest(BotSwatter("Ginz@gmail.asdgkjh"));

function test(username){
    var pair = "xander"
    if(username.startsWith("*") & username.endsWith("*")){
        // Split it on the wildcard and assign it to itself
        username = username.slice(1);
        username = username.slice(0, -1);
        // Create pattern for wildcards
        const wildcardPattern = `.*${username}.*`;
        // Create a RegExp
        const wildcardValidator = RegExp(wildcardPattern);
        // Test email against wildcard pattern
        if(wildcardValidator.test(pair)){
            return true;
        }
    } else if(username.startsWith("*")) {
        // Split it on the wildcard and assign it to itself
        username = username.slice(1);
        // Create pattern for wildcards
        const wildcardPattern = `.*${username}`;
        // Create a RegExp
        const wildcardValidator = RegExp(wildcardPattern);
        // Test email against wildcard pattern
        if(wildcardValidator.test(pair)){
            return true;
        }
    } else if(username.endsWith("*")){
        // Split it on the wildcard and assign it to itself
        username = username.slice(0, -1);
        // Create pattern for wildcards
        const wildcardPattern = `${username}.*`;
        // Create a RegExp
        const wildcardValidator = RegExp(wildcardPattern);
        // Test email against wildcard pattern
        if(wildcardValidator.test(pair)){
            return true;
        }
    } else {
        return false;
    }
}