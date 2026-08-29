/**
 * @param {number} n
 * @return {number}
 */
var maxProduct = function(n) {
    let digitArr = new Array();
    let maxProduct = 0;
    
    while(n > 0){
        let digit = n % 10;
        digitArr.push(digit);
        n = Math.floor(n / 10);
        console.log("Digit = " + digit + "new n " + n)
    }

    //find max product
    for(let i = 0; i < digitArr.length - 1; i++){
        for(let j = i + 1; j < digitArr.length; j++){
            maxProduct = Math.max(maxProduct, digitArr[i] * digitArr[j]);

            console.log("Max Product: = " + maxProduct + " i: " + i + " j: " + j);
        }
    }

    return maxProduct;
};