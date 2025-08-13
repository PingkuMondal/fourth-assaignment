function totalFine( fare ) {
    if(typeof fare !== 'number' || fare<=0 ){
        return  "Invalid";
    }
    const fine=(fare+fare*(20/100)+30);
    const fineCharge=parseFloat(fine.toFixed(2));
    return fineCharge;
        
}

const input=-50;
const total=totalFine(input);
console.log(total);