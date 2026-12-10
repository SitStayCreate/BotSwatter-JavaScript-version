import {Domains} from "./Domains.js";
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
export function WhiteListedDomains(){

    // Create Domains prototype
    this.domains = new Domains();
}

WhiteListedDomains.prototype.getDomains = function(domainString) {
    if(domainString.startsWith("a")){
        return this.domains.getaDomains();
    } else if(domainString.startsWith("b")){
        return this.domains.getbDomains();
    } else if(domainString.startsWith("c")) {
        return this.domains.getcDomains();
    } else if(domainString.startsWith("d")) {
        return this.domains.getdDomains();
    } else if(domainString.startsWith("e")){
        return this.domains.geteDomains();
    } else if(domainString.startsWith("f")) {
        return this.domains.getfDomains();
    } else if(domainString.startsWith("g")) {
        return this.domains.getgDomains();
    }  else if(domainString.startsWith("h")){
        return this.domains.gethDomains();
    } else if(domainString.startsWith("i")) {
        return this.domains.getiDomains();
    } else if(domainString.startsWith("j")) {
        return this.domains.getjDomains();
    } else if(domainString.startsWith("k")){
        return this.domains.getkDomains();
    } else if(domainString.startsWith("l")) {
        return this.domains.getlDomains();
    } else if(domainString.startsWith("m")) {
        return this.domains.getmDomains();
    } else if(domainString.startsWith("n")){
        return this.domains.getnDomains();
    } else if(domainString.startsWith("o")) {
        return this.domains.getoDomains();
    } else if(domainString.startsWith("p")) {
        return this.domains.getpDomains();
    } else if(domainString.startsWith("q")){
        return this.domains.getqDomains();
    } else if(domainString.startsWith("r")) {
        return this.domains.getrDomains();
    } else if(domainString.startsWith("s")) {
        return this.domains.getsDomains();
    }  else if(domainString.startsWith("t")){
        return this.domains.gettDomains();
    } else if(domainString.startsWith("u")) {
        return this.domains.getuDomains();
    } else if(domainString.startsWith("v")) {
        return this.domains.getvDomains();
    } else if(domainString.startsWith("w")){
        return this.domains.getwDomains();
    } else if(domainString.startsWith("x")) {
        return this.domains.getxDomains();
    } else if(domainString.startsWith("y")) {
        return this.domains.getyDomains();
    } else {
        return this.domains.getzDomains();
    }
};