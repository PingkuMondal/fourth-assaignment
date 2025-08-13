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

const input="Serv er : : Do wn";
const only=onlyCharacter(input);
console.log(only);