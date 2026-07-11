import { useState } from "react";

function AITutor() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      user: "AI Tutor",
      text: "Hello! Main aapki study me help kar sakta hoon 🤖"
    }
  ]);


  function sendMessage(){

    if(message.trim() === "") return;

    setChat([
      ...chat,
      {
        user: "You",
        text: message
      },
      {
        user: "AI Tutor",
        text: "Ye ek AI generated response hai. Main aapko explain karunga."
      }
    ]);

    setMessage("");

  }


  return (
    <div>

      <h1>AI Tutor 🤖</h1>


      <div>

        {
          chat.map((item,index)=>(
            <p key={index}>
              <b>{item.user}:</b> {item.text}
            </p>
          ))
        }

      </div>


      <input
        type="text"
        placeholder="Ask your doubt..."
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
      />


      <button onClick={sendMessage}>
        Send
      </button>


    </div>
  );
}

export default AITutor;