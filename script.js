const screen = document.getElementById("screen");

const scenes = [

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
    text:"SEARCHING FOR FUTURE LEADERS..."
},

{
    text:"CANDIDATE FOUND."
},

{
    text:"MAYBE IT'S YOU."
},

{
    text:"H - 3",
    big:true
},

{
    html:`
    <div class="show">
        <h1>LATIHAN DASAR KEPEMIMPINAN MAHASISWA</h1>

        <div class="subtitle">
            HIMPUNAN MAHASISWA PROGRAM STUDI PENDIDIKAN MATEMATIKA
        </div>
    </div>
    `
},

{
    html:`
    <div class="show">
        <h1>5 - 6 DESEMBER 2026</h1>
    </div>
    `
},

{
    html:`
    <div class="show">

        <h1 style="margin-bottom:30px;">
        MENCETAK PEMIMPIN MUDA
        </h1>

        <div class="theme">

        KRITIS, RESILIEN, DAN VISIONER

        <br><br>

        SEBAGAI KATALISATOR

        <br>

        PERUBAHAN BERKELANJUTAN

        </div>

        <div style="
        margin-top:50px;
        font-size:1rem;
        letter-spacing:5px;
        color:#0006b3;
        ">
        THE JOURNEY BEGINS
        </div>

    </div>
    `
}

];

let current = 0;

function nextScene(){

    if(current >= scenes.length) return;

    const item = scenes[current];

    screen.innerHTML = "";

    if(item.text){

        const div = document.createElement("div");

        div.className = "text show";

        if(item.big){
            div.classList.add("big");
            div.classList.add("blink");
        }

        div.textContent = item.text;

        screen.appendChild(div);

    }else{

        screen.innerHTML = item.html;

    }

    current++;

    setTimeout(nextScene, 3000);

}

nextScene();
