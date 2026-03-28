const btn=document.getElementById('changeColorBtn')
function getRandomColor(){
    const letters='0123456789ABCDEF';
    let color='#';
    for(let i=0;i<6;i++){
        color+=letters[Math.floor(Math.random()*16)];
    }
    return color;
}
btn.addEventListener('click',function(){
    const newColor=getRandomColor();
    document.body.style.backgroundColor=newColor;
});
const img=document.getElementById('myImage');
const button2=document.getElementById('likeit');
const imglist=[
    'img1.jpg',
    'img2.jpg'
];
let imgindex=0;
button2.addEventListener('click',function(){
    imgindex++;
    if(imgindex>=imglist.length){
        imgindex=0;
    }
    img.src=imglist[imgindex];
})
img.addEventListener('click',function(){
    const newColor=getRandomColor();
    img.style.borderColor=newColor;
    img.style.borderWidth='1px';
    img.style.borderStyle='solid';
});
const modal=document.getElementById('My modal');
const openBtn=document.getElementById('openModalBtn');
const closeBtn=document.getElementById('closeModalBtn');
openBtn.addEventListener('click',()=>{
    modal.classList.add('show');
});
closeBtn.addEventListener('click',()=>{
    modal.classList.add('show');
});
modal.addEventListener('click',(e)=>{
    if(e.target==modal){
        modal.classList.remove('show');
    }
});
img.style.transform="scale(1.1) rotate(5deg)";
img.style.transition="all 0.3s ease";
setTimeout(function(){
img.style.transform="scale(1) rotate(0deg)";
},500);