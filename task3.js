function  bestTeam( player1, player2 ) {

    const value1=player1.foul+player1.cardY+player1.cardR;
    const value2=player2.foul+player2.cardY+player2.cardR;

    if(typeof player1 !== 'object' || typeof player2 !== 'object' || Array.isArray(player1)===true || Array.isArray(player2)===true|| player1===null || player2 ===null){
        return "Invalid";
    }
   
    if(Object.keys(player1).length !==4 || Object.keys(player2).length !==4 ){
        return "Invalid";

    }
   for(const play1 in player1){
    if(typeof player1.foul !=='number' || typeof player1.cardY !=='number' || typeof player1.cardR !=='number'){
        return "Invalid";
    }
    }
    for(const play2 in player2){
    if(typeof player2.foul !=='number' || typeof player2.cardY !=='number' || typeof player2.cardR !=='number'){
        return "Invalid";
    }
   }
    if(value1>value2){
        return player2.name;
    }
    else if(value1===value2){
        return "Tie";
    }
    else{
        return player1.name;
    }
        
}

const input1= ['name:', "Argentina", 'foul:', 17, 'cardY :', 0, 'cardR :', 0];
const input2= ['name:', "france", 'foul:', 27, 'cardY :', 0, 'cardR :', 0] ;

const team=bestTeam(input1,input2);
console.log(team);
