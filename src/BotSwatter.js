import {BlackList} from "./BlackList.js";
import {WhiteList} from "./WhiteList.js";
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

function checkWhiteList(emailDict){

    var TLD = emailDict["TLD"];
    // Instantiate a WhiteList prototype
    var whiteList = new WhiteList();
    // Retrieve a tldList
    var tldList = whiteList.getTLDs(TLD.charAt(0));

    // Swat bots using whitelisted TLDs
    for(var counter=0; counter<tldList.length; counter++){
        // Retrieve a whitelisted TLD
        var whiteListedTLD = tldList[counter];
        // Compare TLD against the whitelisted TLD
        if(TLD === whiteListedTLD) {
            return true;
        }
    }

    return false;
}

function checkBlackList(emailDict){
    // Create a BlackList prototype
    var blackList = new BlackList();

    // Get userNames, domainNames, and TLDs
    var userNames = blackList.getuserNames();
    var domainNames = blackList.getDomainNames();
    var TLDs = blackList.getTLDs();

    // Swat bots using blacklisted usernames
    for(var counter=0; counter<userNames.length; counter++){
        // Retrieve a userName
        var userName = userNames[counter];
        // Test the userName
        if(userName === emailDict["userName"]) {
            return true;
        }
    }
    // Swat bots using blacklisted domains
    for(var counter=0; counter<domainNames.length; counter++){
        // Retrieve a domainName
        var domainName = domainNames[counter]
        // Test the domainName
        if(domainName === emailDict["domainName"]) {
            return true;
        }
    }
    
    // Swat bots using blacklisted TLDs
    for(var counter=0; counter<TLDs.length; counter++){
        // Retrieve a TLD
        var TLD = TLDs[counter]
        // Test the email
        if(TLD === emailDict["TLD"]) {
            return true;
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

    // If email is valid format, swat bots, otherwise return false
    if(validateEmail(email)){
        // Retrieve dictionary of username, domainname, and TLD
        var emailDict = splitEmail(email);
        // Check the TLD against the whitelist, if not found return false
        if(checkWhiteList(emailDict)){
            // Test against the BlackList and if found, return false
            if(checkBlackList(emailDict)){
                return false;
            }
        } else {
            return false;
        }
    } else {
        return false;
    }

    return true;
}