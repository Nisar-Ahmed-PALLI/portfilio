let bg3=document.querySelector(".back");
let bg4=document.querySelector(".sor");
const icon = document.querySelector("#heading i");
const icon2 = document.querySelector("#heading2 i");
const icon3 = document.querySelector("#heading3 i");

async function demo(color,delay){
  return new Promise((resolve)=>{
    setTimeout(()=>{
                icon.style.color=color;
                icon2.style.color=color;
                icon3.style.color=color;
                resolve();
    },delay);
  });
};

  async function name() {
        while(true){
          await  demo("black",1000); 
          await  demo("red",1000); 
        }
  }
  name();



async function changeColor(color, delay,shadow,opacity) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let bg=document.querySelector(".lang");

   bg.style.borderColor=color;
   bg4.style.borderColor=color;

   bg4.style.boxShadow=shadow;
   bg.style.boxShadow=shadow;
   bg.style.boxShadow=opacity;
      resolve();
    }, 1000);
  });
}

async function repeatColors() {
  while (true) {
    await changeColor("black", 1000, "4px 5px 20px red","1");
    await changeColor("yellow", 1000,"","0.7"); 
}
}
repeatColors();


let progressBars = document.querySelectorAll(".progress");
 progressBars.forEach((bar) => {
  let target = bar.getAttribute("data-percent");
  let count = 0;
  let speed = setInterval(() => {
    count++;
    bar.style.width = count + "%";
    bar.innerHTML = count + "%";
    if(count == target){
      clearInterval(speed);
    }
  }, 30);
});