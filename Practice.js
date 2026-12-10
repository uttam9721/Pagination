// let str= "He llo";
// let result =""
// for (let i = 0; i < str.length; i++) {
//     if(str[i]!==" "){
//         result+=str[i];

//     }
// }
// console.log(result)


// let str="JavaScript";
// let count=0;
// for(let i=0;i<str.length;i++){
//     if(str[i]==="a"||str[i]==="b"||str[i]==="c"||str[i]==="d"||str[i]==="e"){
//         count++;
//     }
// }
// console.log(count);



// let str="JavaScript";
// let count=0;
// for(let i=0;i<str.length;i++){
//     if(str[i]!=="a"&&str[i]!=="b"&&str[i]!=="c"&&str[i]!=="d"&&str[i]!=="e"){
//         count++;
//     }
// }
// console.log(count);


// let str="aabbcc";
// let result="";
// let count=1;
// for(let i=0;i<str.length;i++){
//     if(str[i]===str[i+1]){
//         count++;
//     }else{
//         result+=str[i]+count;
//         count=1;
//     }

// }
// console.log(result);


function reverseString(str){
    let count=1;
    let result="";
    for(let i=0;i<str.length;i++){
        if(str[i]===str[i+1]){
            count++;
        }else{
            result+=str[i]+count;
            count=1;
        }
    }
    console.log(result);
}
reverseString("aabbcc")