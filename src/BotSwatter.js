import {BlackList} from "./BlackList/BlackList.js";
import {WhiteList} from "./Whitelist/WhiteList.js";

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

function checkWhiteListedEmails(email, whiteList){
    // Get an emailList from the whiteList
    var emailList = whiteList.getEmails(email);

    // Pass thru using whitelisted Emails
    for(var counter=0; counter<emailList.length; counter++){
        // Retrieve a whitelisted Email
        var whiteListedEmail = emailList[counter];
        whiteListedEmail = whiteListedEmail.toLowerCase();
        // Compare TLD against the whitelisted TLD
        if(email === whiteListedEmail) {
            return true;
        }
    }
    
    return false;
}

function checkWhiteListedPairs(emailDict, whiteList){
    // Get domain + TLD pair
    var pair = emailDict["domainName"];
    pair += ".";
    pair += emailDict["TLD"];
    // Get a pairList from the whiteList
    var pairList = whiteList.getPairs(pair);

    // Swat bots using whitelisted pairs
    for(var counter=0; counter<pairList.length; counter++){
        // Retrieve a whitelisted pair
        var whiteListedPair = pairList[counter];
        whiteListedPair = whiteListedPair.toLowerCase();
        // If pair has a wildcard for its TLD
        if(whiteListedPair.includes("*")){
            // Split it on the wildcard and assign it to itself
            whiteListedPair = whiteListedPair.split("*")[0];
            // Create pattern for wildcards
            const wildcardPattern = `${whiteListedPair}.+`;
            // Create a RegExp
            const wildcardValidator = RegExp(wildcardPattern);
            // Test email against wildcard pattern
            if(wildcardValidator.test(pair)){
                return true;
            }
        }
        // Compare pair against the whitelisted pair
        if(pair === whiteListedPair) {
            return true;
        }
    }

    return false;
}

function checkWhiteListedTLDs(emailDict, whiteList){
    // Get TLD
    var TLD = emailDict["TLD"];
    // Get a tldList from the whiteList
    var tldList = whiteList.getTLDs(TLD);

    // Swat bots using whitelisted TLDs
    for(var counter=0; counter<tldList.length; counter++){
        // Retrieve a whitelisted TLD
        var whiteListedTLD = tldList[counter];
        whiteListedTLD = whiteListedTLD.toLowerCase();
        // Compare TLD against the whitelisted TLD
        if(TLD === whiteListedTLD) {
            return true;
        }
    }
    
    return false;
}

function checkBlackListedEmails(email, blackList){
    // Get an emailList from the blackList
    var emailList = blackList.getEmails(email);

    // Swat bots using blacklisted email
    for(var counter=0; counter<emailList.length; counter++){
        // Retrieve a blacklisted email
        var blackListedEmail = emailList[counter];
        blackListedEmail = blackListedEmail.toLowerCase();
        // Compare email against the blacklisted email
        if(email === blackListedEmail) {
            return true;
        }
    }

    return false;
}

function checkBlackListedPairs(emailDict, blackList){
    // Get domain + TLD pair
    var pair = emailDict["domainName"];
    pair += ".";
    pair += emailDict["TLD"];
    // Get a pairList from the blackList
    var pairList = blackList.getPairs(pair);

    // Swat bots using blacklisted pair
    for(var counter=0; counter<pairList.length; counter++){
        // Retrieve a blacklisted pair
        var blackListedPair = pairList[counter];
        blackListedPair = blackListedPair.toLowerCase();
        // Compare pair against the blacklisted pair
        if(pair === blackListedPair) {
            return true;
        }
    }

    return false;
}

function checkBlackListedUsers(emailDict, blackList){
    // Get user
    var userName = emailDict["userName"];
    // Set wilcard character
    var wildcard = "*";
    // Throw out usernames that start with the wildcard
    if(userName.startsWith(wildcard)){
        return false;
    }
    // userNameList
    var userNameList = blackList.getUsers(userName);

    // Swat bots using blacklisted usernames
    for(var counter=0; counter<userNameList.length; counter++){
        // Retrieve a blacklisted username
        var blackListedUser = userNameList[counter];
        blackListedUser = blackListedUser.toLowerCase();
        // check for a wildcard at the end of the string
        if(blackListedUser.endsWith("*")){
            // Split it on the wildcard and assign it to itself
            blackListedUser = blackListedUser.slice(0, -1);
            // Create pattern for wildcards
            const wildcardPattern = `${blackListedUser}.*`;
            // Create a RegExp
            const wildcardValidator = RegExp(wildcardPattern);
            // Test email against wildcard pattern
            if(wildcardValidator.test(userName)){
                return true;
            }
        }

        // Compare username against the blacklisted TLD
        if(userName === blackListedUser) {
            return true;
        }
    }

    // Swat bots with wildcards
    // wildcardList
    var wildcardList = blackList.getUsers(wildcard);
    // Swat bots using blacklisted usernames
    for(var counter=0; counter<wildcardList.length; counter++){
        // Retrieve a blacklisted username
        var blackListedUser = wildcardList[counter];
        blackListedUser = blackListedUser.toLowerCase();
        // If string ends with wildcard, search for it in the username
        if(blackListedUser.endsWith("*")){
            // Split it on the wildcard and assign it to itself
            blackListedUser = blackListedUser.slice(1);
            blackListedUser = blackListedUser.slice(0, -1);
            // Create pattern for wildcards
            const wildcardPattern = `.*${blackListedUser}.*`;
            // Create a RegExp
            const wildcardValidator = RegExp(wildcardPattern);
            // Test email against wildcard pattern
            if(wildcardValidator.test(userName)){
                return true;
            }
        // If string starts with a wildcard, search for it at the end
        // of the username
        } else {
            // Split it on the wildcard and assign it to itself
            blackListedUser = blackListedUser.slice(1);
            // Create pattern for wildcards
            const wildcardPattern = `.*${blackListedUser}`;
            // Create a RegExp
            const wildcardValidator = RegExp(wildcardPattern);
            // Test email against wildcard pattern
            if(wildcardValidator.test(userName)){
                return true;
            }
        }
    }

    return false;
}

function validateEmail(email){

    // Valid emails follow this regex pattern
    const emailPattern = /.+@.+\..+/;
    // Create a RegExp
    const emailValidator = RegExp(emailPattern);

    // Test email against the RegExp
    return emailValidator.test(email);
}

function splitEmail(email){
    email = email.toLowerCase();
    var split_email = email.split("@");
    var userName = split_email[0];
    var split_domain = split_email[1].split(".");
    var domainName = split_domain[0];
    var TLD = "";
    for (var i = 1; i < split_domain.length; i++) {
        TLD += split_domain[i];
        if (i < split_domain.length - 1) {
            TLD += ".";
        }
    }

    return {"userName": userName, 
        "domainName": domainName, 
        "TLD": TLD};
}

export function BotSwatter(email){
    console.log("Validated by Joker & Ginz");
    // Format email
    email = email.toLowerCase();

    // If email is not valid format, reject the submission
    if(!validateEmail(email)){
        return false;
    }

    // Retrieve dictionary of username, domainname, and TLD
    var emailDict = splitEmail(email);

    // Instantiate a WhiteList prototype
    var whiteList = new WhiteList();

    // Instantiate a BlackList prototype
    var blackList = new BlackList();

    // If email is whitelisted, pass thru
    if(checkWhiteListedEmails(email, whiteList)){
        return true;
    }

    // If email is not in the WhiteList, swat bots
    if(!checkWhiteListedPairs(emailDict, whiteList)){
        return false;
    }

    // If email is not in the WhiteList, swat bots
    if(!checkWhiteListedTLDs(emailDict, whiteList)){
        return false;
    }

    // If email is in the BlackList, swat bots
    if(checkBlackListedEmails(email, blackList)){
        return false;
    }

    // If domain is in the BlackList, swat bots
    if(checkBlackListedPairs(emailDict, blackList)){
        return false;
    }

    // If user is in the BlackList, swat bots
    if(checkBlackListedUsers(emailDict, blackList)){
        return false;
    }

    return true;
}