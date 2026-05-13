const App = () => {
  return (
  

   <>
  
  <div className="topbar">
    <div className="topbar-left">
      <span>📞 139 Railway Enquiry</span>
      <span>📧 care@irctc.co.in</span>
    </div>
    <div className="topbar-right">
      <span>🌐 English</span>
      <span>🚆 IRCTC Rail Connect</span>
    </div>
  </div>
  {/* NAVBAR */}
  <nav className="navbar">
    <div className="logo">
      <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/45/IRCTC_Logo.svg/1200px-IRCTC_Logo.svg.png" />
      <h2>IRCTC</h2>
    </div>
    <ul className="nav-links">
      <li>Home</li>
      <li>Train Tickets</li>
      <li>Flight Tickets</li>
      <li>Hotels</li>
      <li>Tourism</li>
      <li>Contact</li>
    </ul>
    <a href="#" className="login-btn">
      Login
    </a>
  </nav>
  {/* HERO */}
  <section className="hero">
    <div className="hero-content">
      <div className="hero-text">
        <h1>Explore India By Rail</h1>
        <p>
          Book train tickets, holiday packages, meals, hotels, and much more
          with our premium railway experience.
        </p>
        <div className="hero-buttons">
          <a href="#" className="primary-btn">
            Book Tickets
          </a>
          <a href="#" className="secondary-btn">
            Explore Tourism
          </a>
        </div>
      </div>
      {/* BOOKING CARD */}
      <div className="booking-card">
        <h2>Train Ticket Booking</h2>
        <div className="booking-grid">
          <input type="text" placeholder="From Station" />
          <input type="text" placeholder="To Station" />
          <input type="date" />
          <select>
            <option>All Classes</option>
            <option>Sleeper</option>
            <option>AC 3 Tier</option>
            <option>AC 2 Tier</option>
            <option>First AC</option>
          </select>
          <select>
            <option>General</option>
            <option>Tatkal</option>
            <option>Premium Tatkal</option>
          </select>
          <select>
            <option>1 Passenger</option>
            <option>2 Passengers</option>
            <option>3 Passengers</option>
          </select>
        </div>
        <button className="search-btn">Search Trains</button>
      </div>
    </div>
  </section>
  {/* SERVICES */}
  <section className="services">
    <h2 className="section-title">Our Premium Services</h2>
    <p className="section-subtitle">
      Enjoy smart travel booking and tourism facilities
    </p>
    <div className="service-grid">
      <div className="service-card">
        <img src="https://cdn-icons-png.flaticon.com/512/61/61205.png" />
        <h3>Train Booking</h3>
        <p>
          Fast and secure train ticket reservation with live seat availability.
        </p>
      </div>
      <div className="service-card">
        <img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" />
        <h3>Hotel Booking</h3>
        <p>Discover luxury and budget hotels across India at best prices.</p>
      </div>
      <div className="service-card">
        <img src="https://cdn-icons-png.flaticon.com/512/201/201623.png" />
        <h3>Flight Tickets</h3>
        <p>Book domestic and international flights seamlessly online.</p>
      </div>
      <div className="service-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" />
        <h3>Food On Train</h3>
        <p>Get fresh restaurant food delivered directly to your train seat.</p>
      </div>
    </div>
  </section>
  {/* DESTINATIONS */}
  <section className="destinations">
    <h2 className="section-title" align="center">
      Popular Tourist Destinations
    </h2>
    <p className="section-subtitle" align="center">
      Discover India's beautiful travel locations
    </p>
    <div className="destination-grid">
      <div className="destination-card">
        <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1400" />
        <div className="destination-content">
          <h3>Taj Mahal</h3>
          <p>Experience the beauty of the world-famous monument in Agra.</p>
        </div>
      </div>
      <div className="destination-card">
        <img src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1400" />
        <div className="destination-content">
          <h3>Kerala Backwaters</h3>
          <p>Enjoy peaceful houseboat journeys in God's own country.</p>
        </div>
      </div>
      <div className="destination-card">
        <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1400" />
        <div className="destination-content">
          <h3>Jaipur</h3>
          <p>
            Explore royal palaces, forts, and colorful markets in Rajasthan.
          </p>
        </div>
      </div>
    </div>
  </section>
  {/* APP SECTION */}
  <section className="app-section">
    <img src="https://cdn-icons-png.flaticon.com/512/888/888879.png" />
    <div className="app-content">
      <h2>Download IRCTC App</h2>
      <p>
        Book train tickets anytime and anywhere using our official mobile
        application with fast payments and live train tracking.
      </p>
      <div className="download-buttons">
        <a href="#">Google Play</a>
        <a href="#">App Store</a>
      </div>
    </div>
  </section>
  {/* TESTIMONIALS */}
  <section className="testimonials">
    <h2 className="section-title">What Travelers Say</h2>
    <p className="section-subtitle">Trusted by millions of passengers</p>
    <div className="testimonial-grid">
      <div className="testimonial-card">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" />
        <h4>Rahul Sharma</h4>
        <p>
          Booking train tickets has never been easier. The UI is smooth and
          modern.
        </p>
      </div>
      <div className="testimonial-card">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" />
        <h4>Priya Verma</h4>
        <p>
          Amazing travel experience with hotel and tourism booking facilities.
        </p>
      </div>
      <div className="testimonial-card">
        <img src="https://randomuser.me/api/portraits/men/76.jpg" />
        <h4>Aman Gupta</h4>
        <p>
          Food delivery on train and live train status features are excellent.
        </p>
      </div>
    </div>
  </section>
  {/* FOOTER */}
  <footer>
    <div className="footer-grid">
      <div className="footer-column">
        <h3>About IRCTC</h3>
        <p>India's leading online railway booking and tourism platform.</p>
      </div>
      <div className="footer-column">
        <h3>Quick Links</h3>
        <ul>
          <li>Train Tickets</li>
          <li>Flight Booking</li>
          <li>Hotels</li>
          <li>Tour Packages</li>
        </ul>
      </div>
      <div className="footer-column">
        <h3>Support</h3>
        <ul>
          <li>Customer Care</li>
          <li>Refund Rules</li>
          <li>FAQs</li>
          <li>Help Center</li>
        </ul>
      </div>
      <div className="footer-column">
        <h3>Contact</h3>
        <ul>
          <li>📞 139 Railway Helpline</li>
          <li>📧 support@irctc.co.in</li>
          <li>📍 New Delhi, India</li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      © 2026 IRCTC Premium Clone | Designed using HTML &amp; CSS
    </div>
  </footer>
  );
  {"}"};
    </>
  );
};

export default App;