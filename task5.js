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

const input=[99, 87, 67, 12 ,87,40];
const report=resultReport(input);
console.log(report);
