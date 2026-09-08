export default function Navbar() {
  return (
    <div className="container-3-4-0 navbar-bar">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M23.3908 0H31.8619C31.8619 16.1381 16.1381 31.8624 0 31.8624C0.29724 31.8624 0.594973 31.8549 0.892213 31.8445C21.1234 29.3879 23.3908 11.332 23.3908 0ZM16.1381 48H24.6082C24.6082 36.668 26.8761 18.6121 47.1073 16.1555C47.4041 16.1451 47.7023 16.1381 48 16.1381C31.862 16.1381 16.1381 31.8624 16.1381 48ZM26.3831 48H31.8619V31.8624H48V16.273C28.5838 19.1409 26.3831 36.8348 26.3831 48ZM0 16.1381V31.7265C19.4162 28.8591 21.6168 11.1657 21.6168 0H16.1381V16.1381H0Z" fill="#B7FB5B" />
      </svg>
      <div className="container-4-5-1 navbar-links">
        <div className="container-5-6-0">
          <div className="text-6-7-0 navbar-link">
            Home
          </div>
          <div className="text-6-7-1 navbar-link">
            About Us
          </div>
          <div className="text-6-7-2 navbar-link">
            Pricing
          </div>
          <div className="text-6-7-3 navbar-link">
            Blog
          </div>
          <div className="text-6-7-4 navbar-link">
            Contact Us
          </div>
        </div>
      </div>
      <div className="container-4-5-2 navbar-actions">
        <div className="container-5-6-0">
          <div className="container-6-7-0">
            <div className="text-7-8-1 navbar-login">
              Login
            </div>
          </div>
        </div>
        <div className="container-5-6-1">
          <div className="container-6-7-0 navbar-cta">
            <div className="text-7-8-1">
              Let’s Talk
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
