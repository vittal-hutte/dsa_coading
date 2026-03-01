

let hello ="jAvascripte"  // kbwbtdsjqua
let result=""
let replaceVowles = ""

for(let i=0;i<hello.length;i++){
    let char=hello[i];

    let charCode = hello.charCodeAt(i);

    if(char === "z"){
        result += "a";
    }
    else if(char ==="Z"){
        result += "A"
    }
    else{
        result += String.fromCharCode(charCode + 1)
    }
}

// console.log(result);


let vowles = "aeiouAEIOU"

for(let i=0;i<hello.length;i++){

    let vowleschar = hello.charCodeAt(i)

    if(vowles.includes(hello[i])){
        replaceVowles += String.fromCharCode(vowleschar +1)
    }
    else{
       replaceVowles += hello[i] 
    }


}

console.log(replaceVowles);

