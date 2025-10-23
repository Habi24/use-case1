function Home() {
  return (
    <section className="intro">
      <h1>Welcome to Chat Room</h1>
      <p>
        A chat room is a virtual space where people communicate in real-time
        through text messages. Perfect for group discussions on topics that matter to you!
      </p>

      <section className="about">
        <h1>About</h1>
        <p>
          Our chat app lets you connect with people instantly. Enjoy group chats,
          file sharing, and seamless communication — whether for personal fun or professional work.
        </p>
      </section>

      <section className="how-to">
        <h1>How to Use?</h1>
        <p>
          1. Download and install the app.<br />
          2. Sign in with your account or scan a QR Code.<br />
          3. Select contacts or groups and start chatting instantly!
        </p>
        <p>Or login using QR code</p>
        <img src="/QR code image.jpg" alt="QR Code" className="qr-img" />
      </section>
    </section>
  );
}

export default Home;
                    