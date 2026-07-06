const chat = document.getElementById("chat");

const messages = [
    {type:"left", text:"Haii lindaaa 😊"},
    {type:"right", text:"Hai juga, ada apa nih.."},

    {type:"left", text:"Aku mau tanya"},
    {type:"right", text:"Silahkan"},

    {type:"left", text:"Apa itu cinta?"},

    {type:"typing"},

    {type:"right", text:"Cinta itu sederhana"},
    {type:"right", text:"Bukan memiliki"},
    {type:"right", text:"Tapi memahami"},

    {type:"left", text:"Kalau sakit hati?"},

    {type:"typing"},

    {type:"right", text:"Belajar ikhlas.."},

    {type:"left", text:"Kalau dia pergi?"},

    {type:"typing"},

    {type:"right", text:"Doakan saja.."},
    {type:"right", text:"Semoga dia bahagia dengan pilihannya.."},

    {type:"left", text:"Walau bukan denganku?"},

    {type:"typing"},

    {type:"right", text:"Yaa..."},
    {type:"right", text:"Itulah cinta ❤️"}
];

let i = 0;

function showMessage(){

    if(i >= messages.length) return;

    const data = messages[i];

    // efek typing
    if(data.type === "typing"){
        const typing = document.createElement("div");
        typing.className = "typing";
        typing.innerText = "Mengetik...";
        chat.appendChild(typing);

        chat.scrollTop = chat.scrollHeight;

        setTimeout(()=>{
            typing.remove();
            i++;
            showMessage();
        },1200);

        return;
    }

    // pesan biasa
    const div = document.createElement("div");
    div.className = "message " + data.type;
    div.innerText = data.text;

    chat.appendChild(div);

    // AUTO SCROLL ke bawah (INI KUNCINYA)
    setTimeout(()=>{
        div.scrollIntoView({behavior:"smooth", block:"end"});
    },50);

    i++;

    setTimeout(showMessage,1200);
}

showMessage();