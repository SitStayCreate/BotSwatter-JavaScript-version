import {Pairs} from "./Pairs.js";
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
export function WhiteListedPairs(){

    // Create Pairs prototype
    this.pairs = new Pairs();
}

WhiteListedPairs.prototype.getPairs = function(pairString) {
    if(pairString.startsWith("a")){
        return this.pairs.getaPairs();
    } else if(pairString.startsWith("b")){
        return this.pairs.getbPairs();
    } else if(pairString.startsWith("c")) {
        return this.pairs.getcPairs();
    } else if(pairString.startsWith("d")) {
        return this.pairs.getdPairs();
    } else if(pairString.startsWith("e")){
        return this.pairs.getePairs();
    } else if(pairString.startsWith("f")) {
        return this.pairs.getfPairs();
    } else if(pairString.startsWith("g")) {
        return this.pairs.getgPairs();
    }  else if(pairString.startsWith("h")){
        return this.pairs.gethPairs();
    } else if(pairString.startsWith("i")) {
        return this.pairs.getiPairs();
    } else if(pairString.startsWith("j")) {
        return this.pairs.getjPairs();
    } else if(pairString.startsWith("k")){
        return this.pairs.getkPairs();
    } else if(pairString.startsWith("l")) {
        return this.pairs.getlPairs();
    } else if(pairString.startsWith("m")) {
        return this.pairs.getmPairs();
    } else if(pairString.startsWith("n")){
        return this.pairs.getnPairs();
    } else if(pairString.startsWith("o")) {
        return this.pairs.getoPairs();
    } else if(pairString.startsWith("p")) {
        return this.pairs.getpPairs();
    } else if(pairString.startsWith("q")){
        return this.pairs.getqPairs();
    } else if(pairString.startsWith("r")) {
        return this.pairs.getrPairs();
    } else if(pairString.startsWith("s")) {
        return this.pairs.getsPairs();
    }  else if(pairString.startsWith("t")){
        return this.pairs.gettPairs();
    } else if(pairString.startsWith("u")) {
        return this.pairs.getuPairs();
    } else if(pairString.startsWith("v")) {
        return this.pairs.getvPairs();
    } else if(pairString.startsWith("w")){
        return this.pairs.getwPairs();
    } else if(pairString.startsWith("x")) {
        return this.pairs.getxPairs();
    } else if(pairString.startsWith("y")) {
        return this.pairs.getyPairs();
    } else {
        return this.pairs.getzPairs();
    }
};