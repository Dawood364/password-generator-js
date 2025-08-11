const passwordBox=document.getElementById("password")

const length=12

const UpperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ"

const LowerCase="abcdefghijklmnopqrstuvwxyz"

const Numbers="0123456789"

const SepcialSymbols="!@#$%^&*()_+-={}[]|\\<>.,?/"

const allchar=UpperCase+LowerCase+Numbers+SepcialSymbols


function createpassword() {
    let password=""

    password+=UpperCase[Math.floor(Math.random()*UpperCase.length)]

    password+=LowerCase[Math.floor(Math.random()*LowerCase.length)]

    password+=Numbers[Math.floor(Math.random()*Numbers.length)]

    password+=SepcialSymbols[Math.floor(Math.random()*SepcialSymbols.length)]

    while(length>password.length){
        password+=allchar[Math.floor(Math.random()*allchar.length)]


    }

    passwordBox.value=password
}
function copypassword() {
    passwordBox.select();

  document.execCommand("copy")
}

