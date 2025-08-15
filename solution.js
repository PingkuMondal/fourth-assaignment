function totalFine( fare ) {
    if(typeof fare !== 'number' || fare<=0 ){
        return  "Invalid";
    }
    const fine=(fare+fare*(20/100)+30);
    const fineCharge=parseFloat(fine.toFixed(2));
    return fineCharge;
        
}

function  onlyCharacter( str ) {
    let word='';
    if(typeof str !== 'string'){
        return "Invalid";
    }
    for(const string of str){
        if(string.includes(' ')){
            continue;
        }
        else{
             word=word+string;
        }
      

    }
    return word.toUpperCase();
     
}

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

function  isSame(arr1 , arr2 ) {

    if(!Array.isArray(arr1) || !Array.isArray(arr2)){
        return "Invalid";
    }
    if(arr1.length !== arr2.length){
        return "Invalid";
    }
    for(let i=0;i<arr1.length;i++){
      if(arr1[i] !== arr2[i]){
         return false;
      }
     
    }
    return true;
         
}


function  resultReport( marks ) {
    let passMark=0;
    let failMark=0;
    let total=0;
        
    if(Array.isArray(marks)===false){
        return "Invalid";
    }
    if(marks.length===0){
        return { finalScore:0,pass:0,fail:0,};
    }
    for(const mark of marks){
        if(typeof mark!=='number'){
            return "Invalid";
        }
        if(mark>=40){
            passMark++;
        }
        else{
            failMark++;
        }
        total+=mark;
        
    }
    const totalMark = Math.round(total/marks.length);
   
    let result={
        finalScore:totalMark,
        pass:passMark,
        fail:failMark,
    };
    return result;
}

