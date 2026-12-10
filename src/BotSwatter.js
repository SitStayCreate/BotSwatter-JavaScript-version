import {BlackListedDomains} from "./BlackListedDomains.js";
import {BlackListedTLDs} from "./BlackListedTLDs.js";
import {BlackListedUsers} from "./BlackListedUsers.js";
import {WhiteListedDomains} from "./WhiteListedDomains.js";
import {WhiteListedPairs} from "./WhiteListedPairs.js";
import {WhiteListedTLDs} from "./WhiteListedTLDs.js";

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

function checkWhiteListedDomains(emailDict){
    // Get domain
    var domain = emailDict["domainName"];
    // Instantiate a WhiteListedDomains prototype
    var whiteListedDomains = new WhiteListedDomains();
    // Retrieve a domainList
    var domainList = whiteListedDomains.getDomains(domain.charAt(0));

    // Swat bots using whitelisted TLDs
    for(var counter=0; counter<domainList.length; counter++){
        // Retrieve a whitelisted TLD
        var whiteListedDomain = domainList[counter];
        // Compare TLD against the whitelisted TLD
        if(domain === whiteListedDomain) {
            return true;
        }
    }

    return false;
}

function checkWhiteListedPairs(emailDict){
    // Get domain + TLD pair
    var pair = emailDict["domainName"];
    pair += ".";
    pair += emailDict["TLD"];
    // Instantiate a WhiteListedDomains prototype
    var whiteListedPairs = new WhiteListedPairs();
    // Retrieve a domainList
    var pairList = whiteListedPairs.getPairs(pair.charAt(0));

    // Swat bots using whitelisted TLDs
    for(var counter=0; counter<pairList.length; counter++){
        // Retrieve a whitelisted TLD
        var whiteListedDomain = pairList[counter];
        // Compare TLD against the whitelisted TLD
        if(pair === whiteListedDomain) {
            return true;
        }
    }

    return false;
}

function checkWhiteListedTLDs(emailDict){
    // Get TLD
    var TLD = emailDict["TLD"];
    // Instantiate a WhiteListedTLDs prototype
    var whiteListedTLDs = new WhiteListedTLDs();
    // Retrieve a tldList
    var tldList = whiteListedTLDs.getTLDs(TLD.charAt(0));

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

function checkBlackListedDomains(blackListedDomains, emailDict){
    // Assign domainNames
    var domainNames = blackListedDomains.getDomainNames();

    // Swat bots using blacklisted domains
    for(var counter=0; counter<domainNames.length; counter++){
        // Retrieve a domainName
        var domainName = domainNames[counter]
        // Test the domainName
        if(domainName === emailDict["domainName"]) {
            return true;
        }
    }

    return false;
}

function checkBlackListedTLDs(blackListedTLDs, emailDict){
    // Assign TLDs
    var TLDs = blackListedTLDs.getTLDs();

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

function checkBlackListedUsers(blackListedUsers, emailDict){
    // Assign userNames
    var userNames = blackListedUsers.getuserNames();

    // Swat bots using blacklisted usernames
    for(var counter=0; counter<userNames.length; counter++){
        // Retrieve a userName
        var userName = userNames[counter];
        // Test the userName
        if(userName === emailDict["userName"]) {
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

export function BotSwatter(email, config){
    console.log("Validated by Joker & Ginz");

    // Format email
    email = email.toLowerCase();

    // Create a BlackListedDomains prototype
    var blackListedDomains = new BlackListedDomains();
    // Create a BlackListedDomains prototype
    var blackListedTLDs = new BlackListedTLDs();
    // Create a BlackListedDomains prototype
    var blackListedUsers = new BlackListedUsers();

    // If email is not valid format, reject the submission
    if(!validateEmail(email)){
        return false;
    }

    // Retrieve dictionary of username, domainname, and TLD
    var emailDict = splitEmail(email);

    var options = config.getOptions();

    // If WhiteListing Domain + TLD pairs is enabled
    if(options["WhiteListPairs"]){
        // If email is not in the WhiteList, swat bots
        if(!checkWhiteListedPairs(emailDict)){
            return false;
        }
    }

    // If WhiteListing TLDs is enabled
    if(options["WhiteListDomains"]){
        // If email is not in the WhiteList, swat bots
        if(!checkWhiteListedDomains(emailDict)){
            return false;
        }
    }

    // If WhiteListing TLDs is enabled
    if(options["WhiteListTLDs"]){
        // If email is not in the WhiteList, swat bots
        if(!checkWhiteListedTLDs(emailDict)){
            return false;
        }
    }

    // If BlackListing Users is enabled
    if(options["BlackListUsers"]){
        // If user is in the BlackList, swat bots
        if(checkBlackListedUsers(blackListedUsers, emailDict)){
            return false;
        }
    }
    
    // If BlackListing Domains is enabled
    if(options["BlackListDomains"]){
        // If domain is in the BlackList, swat bots
        if(checkBlackListedDomains(blackListedDomains, emailDict)){
            return false;
        }
    }

    // If BlackListing TLDs is enabled
    if(options["BlackListTLDs"]){
        // If TLD is in the BlackList, swat bots
        if(checkBlackListedTLDs(blackListedTLDs, emailDict)){
            return false;
        }
    }

    return true;
}