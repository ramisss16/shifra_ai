
// yha hmne button and span jisme(clicke here for talk to me) ko access kiye hai
let btn = document.querySelector("#btn")
let letter = document.querySelector("#letter")
let voice = document.querySelector("#voice")

// yhe ham jo bhi text button me likha aayega use assistant bolega
// js me speech class hoti hai jisse ham bulwa skte hai
function speak(text){
    // yha hamne ak variable bnaye text_speak jisme SpeechSynthesisUtterance object me text pass kra diye 
    let text_speak = new SpeechSynthesisUtterance(text)
    // we can change properties accordinglly
    text_speak.rate =1
    text_speak.pitch =1
    text_speak.volume =1
    // assistant ko ldki ki awaj me bolne ke liye and hindi bolegi
   text_speak.lang="en-GB"
    // yha window me kam ho rha hai speechSynthesis function me speak me text_speak pass kraye ab assistant 
    // bolne lgega
    window.speechSynthesis.speak(text_speak)
}

// yha hamne wishMe name se function bnaye hai jisme vo wish krega time ke acoording
function wishMe(){

//    yha hmne ak variable bnaye day name se jisme date object dale
    let day = new Date()
    // yha variable hours bnaye jisme hamne hours access kre hai jo hours me time pass krenga
    let hours = day.getHours()
   // yha agar hours 0 ke equal and greater and 12 se less hoga se speak function call hoga
   // 24 hours me kam kr rha hai
    if(hours>=0 && hours<12){
        speak("Good morning sir")
    }
     else if(hours>=12 && hours<16){
        speak("Good afternoon sir")
    }
    else{
        speak("Good evening sir")
    }
    

}
 //jab bhi page load hoga tab ye call hoga
window.addEventListener('load', ()=>{
   wishMe()
})

// ab ham kuch bole to ye recognise kre ton ham speechrecognition function ka use krenge 
// jisse ham kuch bole to ye response de 
// it has some rules and ristruction 
// ye laltop me chrome , opera , edge me chlega but firebox and safari me nhi chlega
// and mobile me bhi same
// ye basically jo bhi ham bolte hai ye uske and array ke form me data deta hai jissen ham kuch bhi access kr skte hai

// yha hamne ak variable bnaya speakRecog k name se jisme hamne dono type ki speech access kr liye hai
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
// yha hamne ak variable Recognition ke name se bnaye jisme hmne speechRecognition object bnaye
let Recognition = new speechRecognition()
// yha hamne event bnaye jab bolna start krenge to ye work krega
 Recognition.onresult=(event)=>{
 
    // yha ak variable currentIndex bnaye jisme event resultIndex ko access krega jo hmne console me dekhe the
    let currentIndex = event.resultIndex
    // yha transcript variable bnaye jisme event result me jayega uske bad currentindex(0) uske next 0 jisme transcript 
    // me store hai jo bhi ham bol rhe hai 
    let transcript = event.results[currentIndex][0].transcript
    // yha hamne content (button me jo likha hai) usko call kiye jise hamne phle access kr liye the
    // isse jo bhi ham bolenge vo buttone me text ki jagah likhe aayega
    letter.innerText= transcript
   
    // tha takecommmand me hamne transscript ko pass kr diye isse command se skte hai
    // tolowercase transcript ko lower me convert kr dega
    takecommand(transcript . toLowerCase())
}
// is se jab bhi ham button me click krenge to 
btn.addEventListener("click",()=>{
    Recognition.start()
    // yha jab bhi button me click krenge to button nhii dikhegi
    btn.style.display="none"
    // // jo animation h voice vo dikhega
    voice.style.display="block"
})
// yha ak function bnaye takecommand jisme transcript kr roop me message diye
function takecommand(message){
    // yha jab bolna band krenge to button dikhne lgegi
     btn.style.display="flex"
    //  // yha animation hat jayega
       voice.style.display="none"
    if(message.includes("hello") || message.includes("hey")){
        speak("Hello sir,what can i help you ?")
    }
    else if(message.includes("who are you") || message.includes("tell me about yourself")){
        speak("i am virtual assistant,ans i will help you to solve problem")
    }

    else if(message.includes("how are you", "how r u")){
        speak("I am Shifra, your virtual assistant. I am always fine, and you?")
    }
 
  
    
    else if(message.includes("open youtube")){
        speak("opening youtube")
        window.open("https://www.youtube.com ","_blank")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram")
        window.open("https://www.instagram.com ","_blank")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook")
        window.open("https://www.facebook.com ","_blank")
    }
    else if(message.includes("open google")){
        speak("opening google")
        window.open("https://www.google.com ","_blank")
    }
    else if(message.includes("open chat gpt" , "open chat gpp", "open chat jpt")){
        speak("opening chat gpt")
        window.open("https://www.chatgpt.com","_blank")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator")
        window.open("calculator://")
    }
    else if(message.includes("open whatsapp")){
        speak("opening whatsapp")
        window.open("whatsapp://")
    }
    else if(message.includes("open linkedin")){
        speak("opening linkedin")
        window.open("linkedin://")
    }
 
    else if(message.includes("time")){
       let time = new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
       speak(time)
    }
    else if(message.includes("date")){
       let date = new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
       speak(date)
    }
    else if(message.includes("video")){
        let video = "this is what i found on internate regarding" + message.replace("shifra","") ||  message.replace("shipra","")
        speak(video)
       window.open(`https://www.youtube.com/results?search_query=${message.replace("shipra","")}`,"_blank")
    }
  
    else if(message.includes("music")){
        // let music = "playing music" + message.replace("shifra","") ||  message.replace("shipra","") ||  message.replace("sipra","") ||  
        speak("playing music")
       window.open(`https://open.spotify.com/album/3D4OuBfCaBO8FnY5RiZVIj?uid=e59a32482eaf68bf5042&uri=spotify%3Atrack%3A2TYxwTH2HhL6OLVkZlsDLV${message.replace("shipra","")}`,"_blank")
    }
 
    else{
        let finalText = "this is what i found on internate regarding" + message.replace("shifra","") ||  message.replace("shipra","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("shipra","")}` ,"_blank")
    }
   
    
}