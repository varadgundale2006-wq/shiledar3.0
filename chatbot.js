/* ===============================
   GEMINI API CONFIG
================================= */

const API_KEY = "AIzaSyAuJWOYCCFL74XE0uEymJD8lmFdMKY29j4";  // <-- Put new key here

/* ===============================
   DYNAMIC STYLING (Auto CSS)
   No need to change style.css
================================= */

const style = document.createElement("style");
style.innerHTML = `
#chatToggle{
  position:fixed;
  bottom:25px;
  right:25px;
  width:65px;
  height:65px;
  border-radius:50%;
  background:linear-gradient(135deg,#5a3f28,#b88952);
  color:white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:28px;
  cursor:pointer;
  box-shadow:0 8px 25px rgba(0,0,0,0.4);
  transition:0.4s;
  z-index:9999;
}

/* Expand effect on hover */
#chatToggle:hover{
  width:200px;
  border-radius:35px;
  justify-content:flex-start;
  padding-left:20px;
}

#chatToggle:hover::after{
  content:" Ask Rangna";
  font-size:15px;
  margin-left:10px;
}

/* Chat Window */
#chatWindow{
  position:fixed;
  bottom:100px;
  right:25px;
  width:340px;
  height:440px;
  background:#f7f2ea;
  border-radius:18px;
  box-shadow:0 15px 35px rgba(0,0,0,0.45);
  display:none;
  flex-direction:column;
  overflow:hidden;
  font-family:Segoe UI, sans-serif;
  z-index:9999;
}

#chatWindow.open{
  display:flex;
  animation:popup 0.25s ease;
}

@keyframes popup{
  from{transform:scale(0.6);opacity:0;}
  to{transform:scale(1);opacity:1;}
}

#chatHeader{
  background:linear-gradient(135deg,#4b3321,#8b6b45);
  color:white;
  padding:14px;
  text-align:center;
  font-weight:bold;
  letter-spacing:0.5px;
}

#messages{
  flex:1;
  padding:12px;
  overflow-y:auto;
  font-size:14px;
}

.userMsg{
  background:#d7c2a5;
  padding:8px 12px;
  border-radius:14px;
  margin:6px 0;
  text-align:right;
}

.botMsg{
  background:white;
  padding:8px 12px;
  border-radius:14px;
  margin:6px 0;
  border-left:4px solid #8b6b45;
}

#chatInputArea{
  display:flex;
  border-top:1px solid #ccc;
}

#userInput{
  flex:1;
  border:none;
  padding:12px;
  outline:none;
  font-size:14px;
}

#chatInputArea button{
  width:60px;
  border:none;
  background:#8b6b45;
  color:white;
  font-size:18px;
  cursor:pointer;
  transition:0.2s;
}

#chatInputArea button:hover{
  background:#6f5236;
}
`;
document.head.appendChild(style);

/* ===============================
   CHAT FUNCTION
================================= */

async function sendMessage(){

  const input = document.getElementById("userInput");
  const msg = input.value.trim();

  if(msg === "") return;

  const messages = document.getElementById("messages");

  // User bubble
  messages.innerHTML += `<div class="userMsg">${msg}</div>`;
  messages.scrollTop = messages.scrollHeight;

  input.value = "";

  // Loading bubble
  const loading = document.createElement("div");
  loading.className = "botMsg";
  loading.innerText = "Typing...";
  messages.appendChild(loading);
  messages.scrollTop = messages.scrollHeight;

  try{

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          contents:[
            {
              role:"user",
              parts:[
                {
                  text:`
You are a professional historical guide of Rangna Fort in Maharashtra.
Answer clearly in English.
If the question is unrelated to Rangna Fort, politely refuse.

Question: ${msg}
`
                }
              ]
            }
          ]
        })
      }
    );

    if(!response.ok){
      loading.innerText = "⚠️ API limit reached or server busy.";
      return;
    }

    const data = await response.json();

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text
      || "⚠️ No response from AI.";

    loading.innerText = reply;

  }catch(error){
    loading.innerText = "⚠️ Network error. Check internet connection.";
  }

  messages.scrollTop = messages.scrollHeight;
}

/* ===============================
   ENTER KEY SUPPORT
================================= */

document.getElementById("userInput").addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    sendMessage();
  }
});
