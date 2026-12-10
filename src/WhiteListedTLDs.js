import {TLDs} from "./TLDs.js";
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
export function WhiteListedTLDs(){

    // Create TLDs prototype
    this.tlds = new TLDs();
}

WhiteListedTLDs.prototype.getTLDs = function(tldString) {
    if(tldString.startsWith("a")){
        return this.tlds.getaTLDs();
    } else if(tldString.startsWith("b")){
        return this.tlds.getbTLDs();
    } else if(tldString.startsWith("c")) {
        return this.tlds.getcTLDs();
    } else if(tldString.startsWith("d")) {
        return this.tlds.getdTLDs();
    } else if(tldString.startsWith("e")){
        return this.tlds.geteTLDs();
    } else if(tldString.startsWith("f")) {
        return this.tlds.getfTLDs();
    } else if(tldString.startsWith("g")) {
        return this.tlds.getgTLDs();
    }  else if(tldString.startsWith("h")){
        return this.tlds.gethTLDs();
    } else if(tldString.startsWith("i")) {
        return this.tlds.getiTLDs();
    } else if(tldString.startsWith("j")) {
        return this.tlds.getjTLDs();
    } else if(tldString.startsWith("k")){
        return this.tlds.getkTLDs();
    } else if(tldString.startsWith("l")) {
        return this.tlds.getlTLDs();
    } else if(tldString.startsWith("m")) {
        return this.tlds.getmTLDs();
    } else if(tldString.startsWith("n")){
        return this.tlds.getnTLDs();
    } else if(tldString.startsWith("o")) {
        return this.tlds.getoTLDs();
    } else if(tldString.startsWith("p")) {
        return this.tlds.getpTLDs();
    } else if(tldString.startsWith("q")){
        return this.tlds.getqTLDs();
    } else if(tldString.startsWith("r")) {
        return this.tlds.getrTLDs();
    } else if(tldString.startsWith("s")) {
        return this.tlds.getsTLDs();
    }  else if(tldString.startsWith("t")){
        return this.tlds.gettTLDs();
    } else if(tldString.startsWith("u")) {
        return this.tlds.getuTLDs();
    } else if(tldString.startsWith("v")) {
        return this.tlds.getvTLDs();
    } else if(tldString.startsWith("w")){
        return this.tlds.getwTLDs();
    } else if(tldString.startsWith("x")) {
        return this.tlds.getxTLDs();
    } else if(tldString.startsWith("y")) {
        return this.tlds.getyTLDs();
    } else {
        return this.tlds.getzTLDs();
    }
};