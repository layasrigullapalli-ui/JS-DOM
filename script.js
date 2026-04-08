var txt1 = document.querySelector('#txt1')
var btn1 = document.querySelector('#btn1')
var txt2 = document.querySelector('#txt2')
var btn2 = document.querySelector('#btn2')

btn1.addEventListener('click',()=>{
    txt1.innerHTML="consistency is a key"
    txt1.style.background="crimson"
    txt1.style.color="white"
})
btn2.addEventListener('click',()=>{
    txt2.textContent="something is better than nothing"
    txt2.style.background="blue"
    txt2.style.color="white"
})