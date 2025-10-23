import React, { useEffect, useState } from 'react';


function Contact({ name, email, img, userId }) {
  const handleAddContact = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login first.');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/chat/add-contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({ name, email })
      });
      const data = await res.json();
      if (data.message) {
        alert('Contact added!');
      } else {
        alert(data.error || 'Failed to add contact');
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <div className="profile">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <button onClick={handleAddContact}>Add Contact</button>
    </div>
  );
}


function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const loggedInUserId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');

  // Fetch contacts for logged-in user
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

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle add contact form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name && !form.email) {
      alert('Enter name or email');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/chat/add-contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.message) {
        alert('Contact added!');
        setForm({ name: '', email: '' });
        // Refresh contacts
        const res2 = await fetch('http://localhost:5000/api/chat/contacts', {
          headers: { 'Authorization': token }
        });
        const users = await res2.json();
        setContacts(users);
      } else {
        alert(data.error || 'Failed to add contact');
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <div>
      <form className="add-contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Contact Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Contact Email"
          value={form.email}
          onChange={handleChange}
        />
        <button type="submit">Add Contact</button>
      </form>
      <section className="contacts">
        {contacts.map((c) => (
          <Contact key={c._id} name={c.username} email={c.email} img={"/default.jpg"} userId={c._id} />
        ))}
      </section>
      <style>{`
        .add-contact-form {
          display: flex;
          gap: 1em;
          align-items: center;
          background: #f9f9f9;
          padding: 1em;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          margin-bottom: 1.5em;
        }
        .add-contact-form input {
          padding: 0.5em 1em;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 1em;
        }
        .add-contact-form button {
          padding: 0.5em 1.5em;
          background: #007bff;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 1em;
          cursor: pointer;
          transition: background 0.2s;
        }
        .add-contact-form button:hover {
          background: #0056b3;
        }
      `}</style>
    </div>
  );
}

export default Contacts;
