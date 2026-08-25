/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var rotateString = function(s, goal) {
    let removedChar;
    let newString = s;
    for(let i = 0; i < s.length; i++){
        removedChar = newString[0];
        newString = newString.slice(1) + removedChar;
        console.log(newString);
        if(newString == goal) return true;
    }

    if(newString != goal) return false;
    
};