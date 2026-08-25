/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function(nums, k) {
    let smallestMultiple = Number.MAX_SAFE_INTEGER;
    let placeHolder = k;
    for(let i = 1; i <= nums.length + 1; i++){
        console.log("The place holder is: " + placeHolder);
        if(!nums.includes(placeHolder) && placeHolder < smallestMultiple){
            smallestMultiple = placeHolder;
            console.log("The smallest is: " + smallestMultiple);
        }

        placeHolder = k * (i + 1);
    }

    return smallestMultiple;
};