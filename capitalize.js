function capitalize(str){
    if(!String)return '';

    return str.charAt(0).toUpperCase() + str.slice(1);
}

module.exports= capitalize