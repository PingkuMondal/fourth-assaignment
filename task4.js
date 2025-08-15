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

const input1= [1 , 4, 4] ;
const input2=  [1 , 4  , 4];

const same=isSame(input1,input2);
console.log(same);
