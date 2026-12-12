import {WhiteListEmails} from "./WhiteListEmails.js";
import {WhiteListTLDs} from "./WhiteListTLDs.js";
import {WhiteListPairs} from "./WhiteListPairs.js";
/* Created by SitStayCreate LLC - December 6, 2026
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
export function WhiteList(){
    // Create Emails prototype
    this.whiteListEmails = new WhiteListEmails();

    // Create Pairs prototype
    this.whiteListPairs = new WhiteListPairs();

    // Create TLDs prototype
    this.whiteListTLDs = new WhiteListTLDs();
}

WhiteList.prototype.getEmails = function(emailString) {
    if(emailString.startsWith("a")){
        return this.whiteListEmails.getaEmails();
    } else if(emailString.startsWith("b")){
        return this.whiteListEmails.getbEmails();
    } else if(emailString.startsWith("c")) {
        return this.whiteListEmails.getcEmails();
    } else if(emailString.startsWith("d")) {
        return this.whiteListEmails.getdEmails();
    } else if(emailString.startsWith("e")){
        return this.whiteListEmails.geteEmails();
    } else if(emailString.startsWith("f")) {
        return this.whiteListEmails.getfEmails();
    } else if(emailString.startsWith("g")) {
        return this.whiteListEmails.getgEmails();
    }  else if(emailString.startsWith("h")){
        return this.whiteListEmails.gethEmails();
    } else if(emailString.startsWith("i")) {
        return this.whiteListEmails.getiEmails();
    } else if(emailString.startsWith("j")) {
        return this.whiteListEmails.getjEmails();
    } else if(emailString.startsWith("k")){
        return this.whiteListEmails.getkEmails();
    } else if(emailString.startsWith("l")) {
        return this.whiteListEmails.getlEmails();
    } else if(emailString.startsWith("m")) {
        return this.whiteListEmails.getmEmails();
    } else if(emailString.startsWith("n")){
        return this.whiteListEmails.getnEmails();
    } else if(emailString.startsWith("o")) {
        return this.whiteListEmails.getoEmails();
    } else if(emailString.startsWith("p")) {
        return this.whiteListEmails.getpEmails();
    } else if(emailString.startsWith("q")){
        return this.whiteListEmails.getqEmails();
    } else if(emailString.startsWith("r")) {
        return this.whiteListEmails.getrEmails();
    } else if(emailString.startsWith("s")) {
        return this.whiteListEmails.getsEmails();
    }  else if(emailString.startsWith("t")){
        return this.whiteListEmails.gettEmails();
    } else if(emailString.startsWith("u")) {
        return this.whiteListEmails.getuEmails();
    } else if(emailString.startsWith("v")) {
        return this.whiteListEmails.getvEmails();
    } else if(emailString.startsWith("w")){
        return this.whiteListEmails.getwEmails();
    } else if(emailString.startsWith("x")) {
        return this.whiteListEmails.getxEmails();
    } else if(emailString.startsWith("y")) {
        return this.whiteListEmails.getyEmails();
    } else {
        return this.whiteListEmails.getzEmails();
    }
};

WhiteList.prototype.getPairs = function(pairString) {
    if(pairString.startsWith("a")){
        return this.whiteListPairs.getaPairs();
    } else if(pairString.startsWith("b")){
        return this.whiteListPairs.getbPairs();
    } else if(pairString.startsWith("c")) {
        return this.whiteListPairs.getcPairs();
    } else if(pairString.startsWith("d")) {
        return this.whiteListPairs.getdPairs();
    } else if(pairString.startsWith("e")){
        return this.whiteListPairs.getePairs();
    } else if(pairString.startsWith("f")) {
        return this.whiteListPairs.getfPairs();
    } else if(pairString.startsWith("g")) {
        return this.whiteListPairs.getgPairs();
    }  else if(pairString.startsWith("h")){
        return this.whiteListPairs.gethPairs();
    } else if(pairString.startsWith("i")) {
        return this.whiteListPairs.getiPairs();
    } else if(pairString.startsWith("j")) {
        return this.whiteListPairs.getjPairs();
    } else if(pairString.startsWith("k")){
        return this.whiteListPairs.getkPairs();
    } else if(pairString.startsWith("l")) {
        return this.whiteListPairs.getlPairs();
    } else if(pairString.startsWith("m")) {
        return this.whiteListPairs.getmPairs();
    } else if(pairString.startsWith("n")){
        return this.whiteListPairs.getnPairs();
    } else if(pairString.startsWith("o")) {
        return this.whiteListPairs.getoPairs();
    } else if(pairString.startsWith("p")) {
        return this.whiteListPairs.getpPairs();
    } else if(pairString.startsWith("q")){
        return this.whiteListPairs.getqPairs();
    } else if(pairString.startsWith("r")) {
        return this.whiteListPairs.getrPairs();
    } else if(pairString.startsWith("s")) {
        return this.whiteListPairs.getsPairs();
    }  else if(pairString.startsWith("t")){
        return this.whiteListPairs.gettPairs();
    } else if(pairString.startsWith("u")) {
        return this.whiteListPairs.getuPairs();
    } else if(pairString.startsWith("v")) {
        return this.whiteListPairs.getvPairs();
    } else if(pairString.startsWith("w")){
        return this.whiteListPairs.getwPairs();
    } else if(pairString.startsWith("x")) {
        return this.whiteListPairs.getxPairs();
    } else if(pairString.startsWith("y")) {
        return this.whiteListPairs.getyPairs();
    } else {
        return this.whiteListPairs.getzPairs();
    }
};

WhiteList.prototype.getTLDs = function(tldString) {
    if(tldString.startsWith("a")){
        return this.whiteListTLDs.getaTLDs();
    } else if(tldString.startsWith("b")){
        return this.whiteListTLDs.getbTLDs();
    } else if(tldString.startsWith("c")) {
        return this.whiteListTLDs.getcTLDs();
    } else if(tldString.startsWith("d")) {
        return this.whiteListTLDs.getdTLDs();
    } else if(tldString.startsWith("e")){
        return this.whiteListTLDs.geteTLDs();
    } else if(tldString.startsWith("f")) {
        return this.whiteListTLDs.getfTLDs();
    } else if(tldString.startsWith("g")) {
        return this.whiteListTLDs.getgTLDs();
    }  else if(tldString.startsWith("h")){
        return this.whiteListTLDs.gethTLDs();
    } else if(tldString.startsWith("i")) {
        return this.whiteListTLDs.getiTLDs();
    } else if(tldString.startsWith("j")) {
        return this.whiteListTLDs.getjTLDs();
    } else if(tldString.startsWith("k")){
        return this.whiteListTLDs.getkTLDs();
    } else if(tldString.startsWith("l")) {
        return this.whiteListTLDs.getlTLDs();
    } else if(tldString.startsWith("m")) {
        return this.whiteListTLDs.getmTLDs();
    } else if(tldString.startsWith("n")){
        return this.whiteListTLDs.getnTLDs();
    } else if(tldString.startsWith("o")) {
        return this.whiteListTLDs.getoTLDs();
    } else if(tldString.startsWith("p")) {
        return this.whiteListTLDs.getpTLDs();
    } else if(tldString.startsWith("q")){
        return this.whiteListTLDs.getqTLDs();
    } else if(tldString.startsWith("r")) {
        return this.whiteListTLDs.getrTLDs();
    } else if(tldString.startsWith("s")) {
        return this.whiteListTLDs.getsTLDs();
    }  else if(tldString.startsWith("t")){
        return this.whiteListTLDs.gettTLDs();
    } else if(tldString.startsWith("u")) {
        return this.whiteListTLDs.getuTLDs();
    } else if(tldString.startsWith("v")) {
        return this.whiteListTLDs.getvTLDs();
    } else if(tldString.startsWith("w")){
        return this.whiteListTLDs.getwTLDs();
    } else if(tldString.startsWith("x")) {
        return this.whiteListTLDs.getxTLDs();
    } else if(tldString.startsWith("y")) {
        return this.whiteListTLDs.getyTLDs();
    } else {
        return this.whiteListTLDs.getzTLDs();
    }
};