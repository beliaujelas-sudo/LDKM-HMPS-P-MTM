const screen = document.getElementById('screen');

const scenes = [

{
text:" "
},

{
text:"INITIALIZING LEADERSHIP SYSTEM..."
},

{
text:"LOADING CRITICAL THINKING MODULE..."
},

{
text:"LOADING RESILIENCE MODULE..."
},

{
text:"LOADING VISIONARY MODULE..."
},

{
text:"ACTIVATING CHANGE MAKER PROTOCOL..."
},

{
text:"SEARCHING FOR FUTURE LEADERS..."
},

{
text:"CANDIDATE FOUND."
},

{
text:"MAYBE IT'S YOU."
},

{
text:"ARE YOU READY?"
},

{
text:"H - 3",
big:true
},

{
text:"THE JOURNEY BEGINS"
},

{
html:`
<img
src="poster-ldkm.png"
class="poster"
alt="LDKM 2026">
`
}

];

let current = 0;

function nextScene(){

    if(current >= scenes.length){
        return;
    }

    const item = scenes[current];

    screen.innerHTML = "";

    if(item.text){

        const div = document.createElement('div');

        div.classList.add('text');
        div.classList.add('show');

        if(item.big){
            div.classList.add('big');
            div.classList.add('blink');
        }

        div.textContent = item.text;

        screen.appendChild(div);

    }else{

        screen.innerHTML = item.html;

    }

    current++;

    if(current === scenes.length){

        return;

    }

    setTimeout(nextScene,3000);

}

nextScene();
