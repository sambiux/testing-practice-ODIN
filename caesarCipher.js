function caesarCipher(str, shift) {
    const shiftAmount = ((shift % 26) + 26) % 26; 
  
    return str.split('').map(char => {
      if (/[a-z]/.test(char)) {
       
        const code = char.charCodeAt(0) - 97;
        return String.fromCharCode(((code + shiftAmount) % 26) + 97);
      } else if (/[A-Z]/.test(char)) {
       
        const code = char.charCodeAt(0) - 65;
        return String.fromCharCode(((code + shiftAmount) % 26) + 65);
      } else {
        
        return char;
      }
    }).join('');
  }
  
  module.exports = caesarCipher;