import {BlackListEmails} from "./BlackListEmails.js";
import {BlackListPairs} from "./BlackListPairs.js";
import {BlackListUsers} from "./BlackListUsers.js";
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
export function BlackList(){
    // Create Users prototype
    this.blackListEmails = new BlackListEmails();

    // Create Pairs prototype
    this.blackListPairs = new BlackListPairs();

    // Create Users prototype
    this.blackListUsers = new BlackListUsers();
}

BlackList.prototype.getEmails = function(emailString) {
    if(emailString.startsWith("a")){
        return this.blackListEmails.getaEmails();
    } else if(emailString.startsWith("b")){
        return this.blackListEmails.getbEmails();
    } else if(emailString.startsWith("c")) {
        return this.blackListEmails.getcEmails();
    } else if(emailString.startsWith("d")) {
        return this.blackListEmails.getdEmails();
    } else if(emailString.startsWith("e")){
        return this.blackListEmails.geteEmails();
    } else if(emailString.startsWith("f")) {
        return this.blackListEmails.getfEmails();
    } else if(emailString.startsWith("g")) {
        return this.blackListEmails.getgEmails();
    }  else if(emailString.startsWith("h")){
        return this.blackListEmails.gethEmails();
    } else if(emailString.startsWith("i")) {
        return this.blackListEmails.getiEmails();
    } else if(emailString.startsWith("j")) {
        return this.blackListEmails.getjEmails();
    } else if(emailString.startsWith("k")){
        return this.blackListEmails.getkEmails();
    } else if(emailString.startsWith("l")) {
        return this.blackListEmails.getlEmails();
    } else if(emailString.startsWith("m")) {
        return this.blackListEmails.getmEmails();
    } else if(emailString.startsWith("n")){
        return this.blackListEmails.getnEmails();
    } else if(emailString.startsWith("o")) {
        return this.blackListEmails.getoEmails();
    } else if(emailString.startsWith("p")) {
        return this.blackListEmails.getpEmails();
    } else if(emailString.startsWith("q")){
        return this.blackListEmails.getqEmails();
    } else if(emailString.startsWith("r")) {
        return this.blackListEmails.getrEmails();
    } else if(emailString.startsWith("s")) {
        return this.blackListEmails.getsEmails();
    }  else if(emailString.startsWith("t")){
        return this.blackListEmails.gettEmails();
    } else if(emailString.startsWith("u")) {
        return this.blackListEmails.getuEmails();
    } else if(emailString.startsWith("v")) {
        return this.blackListEmails.getvEmails();
    } else if(emailString.startsWith("w")){
        return this.blackListEmails.getwEmails();
    } else if(emailString.startsWith("x")) {
        return this.blackListEmails.getxEmails();
    } else if(emailString.startsWith("y")) {
        return this.blackListEmails.getyEmails();
    } else {
        return this.blackListEmails.getzEmails();
    }
};

BlackList.prototype.getPairs = function(pairString) {
    if(pairString.startsWith("a")){
        return this.blackListPairs.getaPairs();
    } else if(pairString.startsWith("b")){
        return this.blackListPairs.getbPairs();
    } else if(pairString.startsWith("c")) {
        return this.blackListPairs.getcPairs();
    } else if(pairString.startsWith("d")) {
        return this.blackListPairs.getdPairs();
    } else if(pairString.startsWith("e")){
        return this.blackListPairs.getePairs();
    } else if(pairString.startsWith("f")) {
        return this.blackListPairs.getfPairs();
    } else if(pairString.startsWith("g")) {
        return this.blackListPairs.getgPairs();
    }  else if(pairString.startsWith("h")){
        return this.blackListPairs.gethPairs();
    } else if(pairString.startsWith("i")) {
        return this.blackListPairs.getiPairs();
    } else if(pairString.startsWith("j")) {
        return this.blackListPairs.getjPairs();
    } else if(pairString.startsWith("k")){
        return this.blackListPairs.getkPairs();
    } else if(pairString.startsWith("l")) {
        return this.blackListPairs.getlPairs();
    } else if(pairString.startsWith("m")) {
        return this.blackListPairs.getmPairs();
    } else if(pairString.startsWith("n")){
        return this.blackListPairs.getnPairs();
    } else if(pairString.startsWith("o")) {
        return this.blackListPairs.getoPairs();
    } else if(pairString.startsWith("p")) {
        return this.blackListPairs.getpPairs();
    } else if(pairString.startsWith("q")){
        return this.blackListPairs.getqPairs();
    } else if(pairString.startsWith("r")) {
        return this.blackListPairs.getrPairs();
    } else if(pairString.startsWith("s")) {
        return this.blackListPairs.getsPairs();
    }  else if(pairString.startsWith("t")){
        return this.blackListPairs.gettPairs();
    } else if(pairString.startsWith("u")) {
        return this.blackListPairs.getuPairs();
    } else if(pairString.startsWith("v")) {
        return this.blackListPairs.getvPairs();
    } else if(pairString.startsWith("w")){
        return this.blackListPairs.getwPairs();
    } else if(pairString.startsWith("x")) {
        return this.blackListPairs.getxPairs();
    } else if(pairString.startsWith("y")) {
        return this.blackListPairs.getyPairs();
    } else {
        return this.blackListPairs.getzPairs();
    }
};

BlackList.prototype.getUsers = function(userString) {
    if(userString.startsWith("*")){
        return this.blackListUsers.get8Users();
    }
    else if(userString.startsWith("a")){
        return this.blackListUsers.getaUsers();
    } else if(userString.startsWith("b")){
        return this.blackListUsers.getbUsers();
    } else if(userString.startsWith("c")) {
        return this.blackListUsers.getcUsers();
    } else if(userString.startsWith("d")) {
        return this.blackListUsers.getdUsers();
    } else if(userString.startsWith("e")){
        return this.blackListUsers.geteUsers();
    } else if(userString.startsWith("f")) {
        return this.blackListUsers.getfUsers();
    } else if(userString.startsWith("g")) {
        return this.blackListUsers.getgUsers();
    }  else if(userString.startsWith("h")){
        return this.blackListUsers.gethUsers();
    } else if(userString.startsWith("i")) {
        return this.blackListUsers.getiUsers();
    } else if(userString.startsWith("j")) {
        return this.blackListUsers.getjUsers();
    } else if(userString.startsWith("k")){
        return this.blackListUsers.getkUsers();
    } else if(userString.startsWith("l")) {
        return this.blackListUsers.getlUsers();
    } else if(userString.startsWith("m")) {
        return this.blackListUsers.getmUsers();
    } else if(userString.startsWith("n")){
        return this.blackListUsers.getnUsers();
    } else if(userString.startsWith("o")) {
        return this.blackListUsers.getoUsers();
    } else if(userString.startsWith("p")) {
        return this.blackListUsers.getpUsers();
    } else if(userString.startsWith("q")){
        return this.blackListUsers.getqUsers();
    } else if(userString.startsWith("r")) {
        return this.blackListUsers.getrUsers();
    } else if(userString.startsWith("s")) {
        return this.blackListUsers.getsUsers();
    }  else if(userString.startsWith("t")){
        return this.blackListUsers.gettUsers();
    } else if(userString.startsWith("u")) {
        return this.blackListUsers.getuUsers();
    } else if(userString.startsWith("v")) {
        return this.blackListUsers.getvUsers();
    } else if(userString.startsWith("w")){
        return this.blackListUsers.getwUsers();
    } else if(userString.startsWith("x")) {
        return this.blackListUsers.getxUsers();
    } else if(userString.startsWith("y")) {
        return this.blackListUsers.getyUsers();
    } else {
        return this.blackListUsers.getzUsers();
    }
};