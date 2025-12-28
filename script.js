const eventDate=new Date("2025-12-31T23:59:59").getTime();
const days=document.getElementById("days");
const hours=document.getElementById("hours");
const minutes=document.getElementById("minutes");
const seconds=document.getElementById("seconds");

setInterval(()=>{
  const now=new Date().getTime();
  let diff=parseInt((eventDate-now)/1000);

  if(diff<=0){
    days.textContent="00";
    hours.textContent="00";
    minutes.textContent="00";
    seconds.textContent="00";
    return;
  }

  const d=parseInt(diff/86400);
  diff%=86400;
  const h=parseInt(diff/3600);
  diff%=3600;
  const m=parseInt(diff/60);
  const s=diff%60;

  days.textContent=d.toString().padStart(2,"0");
  hours.textContent=h.toString().padStart(2,"0");
  minutes.textContent=m.toString().padStart(2,"0");
  seconds.textContent=s.toString().padStart(2,"0");
},1000);