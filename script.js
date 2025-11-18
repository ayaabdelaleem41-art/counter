let count=0;
const countValue=document.getElementById("count");

const increaseBtn=document.getElementById("increase");
const decreaseBtn=document.getElementById("decrease");
const resetBtn=document.getElementById("reset");


const plus10Btn =document.getElementById("plus10");
const minus10Btn =document.getElementById("minus10");

function updateCount(){
    countValue.textContent = count;

    if(count>0){
      countValue.style.color="rgba(248, 237, 237, 0.74)";
    }
    else if (count<0){
        countValue.style.color="rgba(183, 12, 12, 0.44)";
    }
    else {
        countValue.style.color="rgba(248, 219, 219, 0.63)";
    }
}
increaseBtn.addEventListener("click",function(){
count++;
updateCount();
});

resetBtn.addEventListener("click",function(){
count=0;
updateCount();
});

 decreaseBtn.addEventListener("click",function(){
count--;
updateCount();
});

plus10Btn .addEventListener("click",function(){
count+=10;
updateCount();
});

minus10Btn.addEventListener("click",function(){
count-=10;
updateCount();
});




