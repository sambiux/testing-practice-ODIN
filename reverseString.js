function reverseStr(str){

    if(!str){
        return '';
    }
    
    else{
    let strArr= str.split('');
    let strReverse= strArr.reverse();
    const cadenaInvertida= strReverse.join('');
    return cadenaInvertida;
    }

}

module.exports= reverseStr;

