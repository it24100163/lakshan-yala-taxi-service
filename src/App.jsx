
import "./App.css";

function App() {
  return (
    <div className="website-container">

      <img
        src="/images/hendrik-cornelissen-jpTT_SAU034-unsplash-1-scaled.jpg"
        alt="Ella Nine Arch Bridge"
        className="background-image"
      />

{/* Taxi Service Logo */}
<img
  src="/images/lakshan-yala-logo.webp"
  alt="Lakshan Yala Taxi Service"
  className="website-logo"
/>

      
<div className="social-links">

  {/* Facebook */}
  <a href="https://facebook.com/"
     target="_blank"
     rel="noopener noreferrer">
    <img src="/images/7bed398644d61cae7c4dd853b558a1c9.png" alt="Facebook" />
  </a>

  {/* YouTube */}
  <a href="https://youtube.com/"
     target="_blank"
     rel="noopener noreferrer">
    <img src="/images/1384060.png" alt="YouTube" />
  </a>

  {/* WhatsApp */}
  <a href="https://wa.me/"
     target="_blank"
     rel="noopener noreferrer">
    <img src="/images/3670051.png" alt="WhatsApp" />
  </a>

  {/* Instagram */}
  <a href="https://instagram.com/"
     target="_blank"
     rel="noopener noreferrer">
    <img
      src="/images/canva-square-instagram-logo-MAElfTPish0.webp"
      alt="Instagram"
    />
  </a>

</div>

    </div>
  );
}

export default App;
