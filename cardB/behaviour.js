// const body = document.body;
// const image = url('./hearfall.gif');
function changeImage(){
            const image = document.getElementById('unlitCake');
            const btn = document.getElementById('btn');
            
            if(btn.textContent=="Click me to light the candle cutie💕"){
                image.src='cake-lit.png';
                btn.textContent="Next🎀";
                document.getElementById('Celebration').play();
                // body.style.backgroundImage = image;
                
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
            }
            else if(btn.textContent=='Next🎀'){
                window.location.href = "message.html";
            }

            }
        