import React, { useEffect, useState } from "react";



function ChatBox({ name, img, userId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const sendMessage = async () => {
    if (!text.trim()) return;
    const token = localStorage.getItem('token');
    const loggedInUserId = localStorage.getItem('userId');
    if (!token || !loggedInUserId) {
      alert('Please login first.');
      return;
    }
    try {
      const participants = [loggedInUserId, userId];
      const res = await fetch('http://localhost:5000/api/chat/save-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({ participants, message: text })
      });
      const data = await res.json();
      if (data.message) {
        setMessages([...messages, text]);
        setText("");
      } else {
        alert(data.error || 'Failed to send message');
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <div className="chat-box">
      <div className="chat-header">{name}</div>
      <div className="chat-container">
        {messages.map((msg, i) => (
          <div key={i} className="message sent">
            {msg}
          </div>
        ))}
      </div>
      <div className="input-bar">
        <img src={img} alt={name} />
        <input
          type="text"
          value={text}
          placeholder={`Message ${name}...`}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}




function Chats() {
  const [contacts, setContacts] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    async function fetchContacts() {
      if (!token) return;
      try {
        const res = await fetch('http://localhost:5000/api/chat/contacts', {
          headers: { 'Authorization': token }
        });
        const users = await res.json();
        setContacts(users);
      } catch (err) {
        setContacts([]);
      }
    }
    fetchContacts();
  }, [token]);

  return (
    <section className="chat-row">
      {contacts.map((c) => (
        <ChatBox key={c._id} name={c.username} img={"/default.jpg"} userId={c._id} />
      ))}
    </section>
  );
}

export default Chats;
