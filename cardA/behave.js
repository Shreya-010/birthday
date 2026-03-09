const btn = document.getElementById('run');
btn.addEventListener('mouseover', ()=>{
    btn.style.position = 'absolute';
    const maxX =window.innerWidth-btn.offsetWidth;
    const maxY = window.innerHeight-btn.offsetHeight;

    const randomX = Math.floor(Math.random()*maxX);
    const randomY = Math.floor(Math.random()*maxY);

    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";
});
const yesBtn = document.getElementById('yes');
yesBtn.addEventListener('click', ()=>{
    const color = ["#ff4d4d", "#ffd24d", "#4dff88", "#4db8ff", "#e04dff"];
            for(let i=0; i<200; i++){
                const conf= document.createElement('div');
                conf.className= "confetti";
                conf.style.background = color[Math.floor(Math.random()*color.length)];
                const x = (Math.random()-0.5)*800+"px";
                const y = (Math.random()-0.5)*600+"px";

                conf.style.setProperty("--x", x);
                conf.style.setProperty("--y", y);
                document.body.appendChild(conf);

                setTimeout(()=>{
                    conf.remove();
                }, 3000);
                }
                window.location.href="happy.html";
            }
);