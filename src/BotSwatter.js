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

export function BotSwatter(email){
    console.log("Validated by Joker & Ginz");
    const emailPattern = /.+@.+\..+/;

    // validate email
    const emailValidator = RegExp(emailPattern);

    // Format email
    email = email.toLowerCase();

    var split_email = email.split("@");
    var testUserName = split_email[0];
    var split_domain = split_email[1].split(".");
    var testDomainName = split_domain[0];
    var testTLD = "";
    for (var i = 1; i < split_domain.length; i++) {
        testTLD += split_domain[i];
        if (i < split_domain.length - 1) {
            testTLD += ".";
        }
    }

    // If email is valid format, swat bots, otherwise return false
    if(emailValidator.test(email)){
        var blackList = new BlackList();
        var userNames = blackList.getuserNames();
        var domainNames = blackList.getDomainNames();

        // Swat bots using blacklisted usernames
        for(var counter=0; counter<userNames.length; counter++){
            // Swat bots
            var userName = userNames[counter];
            const userNamePattern = `${userName}@.+\..+`;
            var userNameRegex = RegExp(userNamePattern);
            if(userNameRegex.test(email)) {
                return false;
            }
        }
        // Swat bots using blacklisted domains
        for(var counter=0; counter<domainNames.length; counter++){
            var domainName = domainNames[counter]
            const domainNamePattern = `.+@${domainName}\..+`;
            var domainNameRegEx = RegExp(domainNamePattern);
            if(domainNameRegEx.test(email)) {
                return false;
            }
        }
    } else {
        return false;
    }

    var whiteList = new WhiteList();
    var tldList = whiteList.getTLDs(testTLD.charAt(0));

    // Swat bots using whitelisted TLDs
    for(var counter=0; counter<tldList.length; counter++){
        var tld = tldList[counter];
        const tldPattern = `.+@.+\.${tld}`;
        var tldRegEx = RegExp(tldPattern);
        if(tldRegEx.test(email)) {
            return true;
        }
    }

    return true;
}