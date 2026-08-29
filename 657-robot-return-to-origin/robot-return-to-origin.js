/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function(moves) {
    xPos = 0;
    yPos = 0;
    for(let i = 0; i < moves.length;i++){
        switch (moves[i]){
            case 'U':
                yPos += 1;
                break;
            case 'D':
                yPos += -1;
                break;
            case 'L':
                xPos += -1;
                break;
            case 'R':
                xPos += 1;
                break;
            default:
                continue;
        }
        console.log('Iteration ' + i + ': x: ' + xPos + ' y: ' + yPos);
    }

    if(yPos == 0 && xPos == 0){
        return true;
    }
    else return false;
};