/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isGood = function(nums) {
    nums.sort((a,b) => a - b);
    let counter = nums[0];

    if(nums.at(-1) != nums.at(-2)){
        return false;
    }
    else if(nums.at(-1) + 1 != nums.length) return false; 

    for(let i = 0; i < nums.length - 1; i++){
        if(nums[i] != counter++) return false;
    }
    return true;
};