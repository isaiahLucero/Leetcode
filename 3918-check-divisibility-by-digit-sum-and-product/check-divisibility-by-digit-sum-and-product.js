/**
 * @param {number} n
 * @return {boolean}
 */
var checkDivisibility = function(n) {
    let digitProduct = 1;
    let digitSum = 0;
    let num = n;

    while(num > 0){
        let digit = num % 10;
        digitProduct *= digit;
        digitSum += digit;
        num = Math.floor(num / 10);
    }

    return n % (digitProduct + digitSum) == 0;
    
};