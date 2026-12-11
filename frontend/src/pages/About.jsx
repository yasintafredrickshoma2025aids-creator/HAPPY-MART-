import './About.css'

export default function About() {
  return (
    <div className="hm-about hm-page">
      <div className="hm-container">
        <div className="hm-about__hero">
          <span className="hm-hero__eyebrow">🇹🇿 Our Story</span>
          <h1>About HappyMart</h1>
          <p>Tanzania's trusted multi-vendor marketplace — built for local businesses, by local people.</p>
        </div>

        <div className="hm-about__grid">
          <div className="hm-about__card hm-card">
            <span className="hm-about__icon">🎯</span>
            <h3>Our Mission</h3>
            <p>
              HappyMart connects small and medium businesses across Tanzania with customers who want
              to shop locally. We make it simple for any business owner to open an online shop,
              upload their products and start earning — from their phone or computer.
            </p>
          </div>

          <div className="hm-about__card hm-card">
            <span className="hm-about__icon">📍</span>
            <h3>Where We Operate</h3>
            <p>
              We launched in Dar es Salaam and are expanding to all Tanzanian regions.
              Our platform supports deliveries guided by real GPS coordinates so customers
              can pin their exact location on a map.
            </p>
          </div>

          <div className="hm-about__card hm-card">
            <span className="hm-about__icon">💰</span>
            <h3>Tanzania-First Pricing</h3>
            <p>
              All prices on HappyMart are displayed in Tanzanian Shillings (TSh).
              There are no hidden currency conversions. What you see is what you pay.
            </p>
          </div>

          <div className="hm-about__card hm-card">
            <span className="hm-about__icon">🤝</span>
            <h3>For Sellers</h3>
            <p>
              Any business owner can register, create a shop, and publish products in minutes.
              Share your shop link on WhatsApp and Facebook to reach even more customers.
            </p>
          </div>
        </div>

        <div className="hm-about__stats">
          {[
            { label: 'Planned Regions', value: '26+', note: 'All Tanzanian regions' },
            { label: 'Launch City',      value: 'DSM',  note: 'Dar es Salaam' },
            { label: 'Currency',         value: 'TSh',  note: 'Tanzanian Shilling' },
            { label: 'Platform',         value: 'Free', note: 'No listing fees' },
          ].map(({ label, value, note }) => (
            <div key={label} className="hm-about__stat">
              <span className="hm-about__stat-value">{value}</span>
              <span className="hm-about__stat-label">{label}</span>
              <span className="hm-about__stat-note">{note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
