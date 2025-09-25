function analizeArr(matr){
    const longitudMat= matr.length;
    const min= Math.min(...matr);
    const max= Math.max(...matr);
    const sumAll= matr.reduce((a, b) => a+b, 0)
    const average= sumAll/longitudMat;

    return{
        longitudMat: longitudMat,
        min: min,
        max: max,
        sumAll: sumAll,
        average: average
    };
}

module.exports= analizeArr;