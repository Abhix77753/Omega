import { auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "./firebase-config.js";

const homeScreen=document.getElementById("homeScreen");
const chatScreen=document.getElementById("chatScreen");
const videoScreen=document.getElementById("videoScreen");
const chatbotRing=document.getElementById("chatbotRing");
const authModal=document.getElementById("authModal");
const settingsModal=document.getElementById("settingsModal");

document.getElementById("textBtn").addEventListener("click",()=>{homeScreen.classList.add("hidden");chatScreen.classList.remove("hidden");});
document.getElementById("videoBtn").addEventListener("click",()=>{homeScreen.classList.add("hidden");videoScreen.classList.remove("hidden");startVideo();});
chatbotRing.addEventListener("click",()=>{aiPopup.classList.remove("hidden");});

document.getElementById("signupBtn").addEventListener("click",()=>{
    const email=document.getElementById("authEmail").value;
    const password=document.getElementById("authPassword").value;
    createUserWithEmailAndPassword(auth,email,password)
        .then(user=>alert("Signup success!"))
        .catch(err=>alert(err.message));
});

document.getElementById("loginBtn").addEventListener("click",()=>{
    const email=document.getElementById("authEmail").value;
    const password=document.getElementById("authPassword").value;
    signInWithEmailAndPassword(auth,email,password)
        .then(user=>alert("Login success!"))
        .catch(err=>alert(err.message));
});

document.getElementById("logoutBtn").addEventListener("click",()=>signOut(auth).then(()=>alert("Logged out!")));

function startVideo(){
    navigator.mediaDevices.getUserMedia({video:true,audio:true})
        .then(stream=>{document.getElementById("localVideo").srcObject=stream;})
        .catch(err=>alert("Video access denied: "+err));
}

document.getElementById("settingsBtn").addEventListener("click",()=>settingsModal.classList.toggle("hidden"));
document.getElementById("darkThemeBtn").addEventListener("click",()=>document.body.style.background="#111");
document.getElementById("lightThemeBtn").addEventListener("click",()=>document.body.style.background="#f0f0f0");

// AI Chatbot
const aiPopup=document.getElementById("aiChatPopup");
const aiChatWindow=document.getElementById("aiChatWindow");
const aiInput=document.getElementById("aiInput");
const aiSendBtn=document.getElementById("aiSendBtn");
const closeAiPopup=document.getElementById("closeAiPopup");

closeAiPopup.addEventListener("click",()=>aiPopup.classList.add("hidden"));

aiSendBtn.addEventListener("click", async ()=>{
    const message=aiInput.value.trim();
    if(!message) return;
    appendMessage("You",message);
    aiInput.value="";
    const response=await fetch("https://api.openai.com/v1/responses",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":"Bearer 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"
        },
        body:JSON.stringify({model:"gpt-4.1-mini", input:message})
    });
    const data=await response.json();
    const aiText=data.output[0].content[0].text||"I didn't understand that.";
    appendMessage("My Omega AI", aiText);
});

function appendMessage(sender,text){
    const msg=document.createElement("div");
    msg.innerHTML=`<strong>${sender}:</strong> ${text}`;
    msg.style.margin="5px 0";
    aiChatWindow.appendChild(msg);
    aiChatWindow.scrollTop=aiChatWindow.scrollHeight;
}