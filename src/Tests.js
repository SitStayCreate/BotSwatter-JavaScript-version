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
import {Config} from "./Config.js";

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

var config = new Config(true, true, true, false, false, true);

// Test email formatting
console.log("\nTest email formatting\n");
console.log("Assert: Passed\n");
emailFormatTest(BotSwatter("Joker", config));
emailFormatTest(BotSwatter("Joker@gmail", config));
emailFormatTest(BotSwatter("gmail.com", config));

// Test blacklisted users
console.log("\nTest blacklisted users\n");
console.log("Assert: Passed\n");
blackListTest(BotSwatter("test@gmail.com", config));
blackListTest(BotSwatter("user@gmail.com", config));

// Test blacklisted domains
console.log("\nTest blacklisted domains\n")
console.log("Assert: Passed\n");
blackListTest(BotSwatter("Joker@mail.com", config));
blackListTest(BotSwatter("Ginz@test.com", config));
blackListTest(BotSwatter("Joker@sleezechic.com", config));

// Test blacklisted TLDs
console.log("\nTest blacklisted TLDs\n")
console.log("Assert: Passed\n");
blackListTest(BotSwatter("Ginz@gmail.ru", config));
blackListTest(BotSwatter("Ginz@gmail.ai", config));
blackListTest(BotSwatter("Ginz@gmail.bot", config));
blackListTest(BotSwatter("Ginz@gmail.io", config));

// Test whitelisted TLDs
console.log("\nTest whitelisted TLDs\n")
console.log("Assert: Passed\n");
whiteListTest(BotSwatter("Joker@gmail.com", config));
whiteListTest(BotSwatter("Ginz@gmail.co.uk", config));
console.log("\nAssert: Fail\n");
whiteListTest(BotSwatter("Ginz@gmail.asdgkjh", config));

// Test Config
// Test blacklisted domains
console.log("\nTest config\n")
var config = new Config(false, true, true, false, false, true);
console.log("\nTest blacklisted domains\n")
console.log("Assert: Failed\n");
blackListTest(BotSwatter("Joker@mail.com", config));
blackListTest(BotSwatter("Ginz@test.com", config));
blackListTest(BotSwatter("Joker@sleezechic.com", config));

var config = new Config(true, false, true, false, false, true);
console.log("\nTest blacklisted TLDs\n")
console.log("Assert: Failed\n");
blackListTest(BotSwatter("Ginz@gmail.ru", config));
blackListTest(BotSwatter("Ginz@gmail.ai", config));
blackListTest(BotSwatter("Ginz@gmail.bot", config));
blackListTest(BotSwatter("Ginz@gmail.io", config));

var config = new Config(true, true, false, false, false, true);
console.log("\nTest blacklisted users\n")
console.log("Assert: Failed\n");
blackListTest(BotSwatter("test@gmail.com", config));
blackListTest(BotSwatter("user@gmail.com", config));

var config = new Config(true, true, true, false, false, false);
console.log("\nTest WhiteListed TLDs\n")
console.log("Assert: Passed\n");
whiteListTest(BotSwatter("Joker@gmail.com", config));
whiteListTest(BotSwatter("Ginz@gmail.co.uk", config));
whiteListTest(BotSwatter("Ginz@gmail.asdgkjh", config));