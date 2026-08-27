/**
 * @param {number[]} nums
 * @param {number} target
 * @param {number} start
 * @return {number}
 */
var getMinDistance = function(nums, target, start) {
    let smallestPath = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < nums.length; i++){
        if(nums[i] == target && Math.abs(i - start) < smallestPath){
            smallestPath = Math.abs(i - start);
        }
    }

    return smallestPath
};