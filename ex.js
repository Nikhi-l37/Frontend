document.addEventListener('DOMContentLoaded', ()=>{
    const external_button = document.getElementById('external-button');
    const output = document.getElementById('output');

    external_button.addEventListener('click',()=>{
        const msg = [
            "These is Nikhil",
            "these message coming from the external js fiel",
            "Hava a nice day!"
        ]
   const now = new Date().toLocaleDateString();
        output.innerHTML = msg[Math.floor(Math.random() * msg.length)] + `<br><br>Date: ${now}`;  
    }
)

})

function external_button1(){
    document.getElementById('output1').innerHTML = "this is from External file";
}