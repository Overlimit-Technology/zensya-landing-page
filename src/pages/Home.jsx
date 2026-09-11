import LogoMarquee from '../components/LogoMarquee';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import IntroFeatureCards from '../components/IntroFeatureCards';
import KeyFeaturesIntro from '../components/KeyFeaturesIntro';
import DoctorsShowcase from '../components/DoctorsShowcase';
import AppointmentsShowcase from '../components/AppointmentsShowcase';
import EmployeesShowcase from '../components/EmployeesShowcase';
import DepartmentsPreview from '../components/DepartmentsPreview';
import DashboardShowcase from '../components/DashboardShowcase';
import Integrations from '../components/Integrations';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import './Home.css';

export default function Home() {
  return (
      <div className="container--0- landing-page">
        <header className="landing-header">
          <Navbar />
        </header>
        <div className="container-0-1-0">
          <div className="container-1-2-0">
            <div className="container-2-3-1 home-stack">
              <Hero />
              <IntroFeatureCards />
            </div>
          </div>
        </div>
        <LogoMarquee />
        <div className="kf-section">
          <KeyFeaturesIntro />
          <div className="kf-grid">
            <div className="kf-row kf-row-a">
              <DoctorsShowcase />
              <AppointmentsShowcase />
            </div>
            <div className="kf-row kf-row-b">
              <EmployeesShowcase />
              <DepartmentsPreview />
            </div>
          </div>
        </div>
        <DashboardShowcase />
        <Integrations />
        <Testimonials />
        <Pricing />
        <FAQ />
        <div className="container-0-1-7">
          <svg width="1440" height="409" viewBox="0 0 1440 409" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0H1440V409H0V0Z" fill="var(--accent)" />
          </svg>
          <svg width="2" height="628" viewBox="0 0 2 628" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line opacity="0.2" x1="0.785185" y1="-220" x2="0.785222" y2="628" stroke="var(--ink)" strokeWidth="1.57037" />
          </svg>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.5412 3.83767C22.646 3.54871 22.8373 3.29906 23.0891 3.12263C23.3408 2.94621 23.6407 2.85156 23.9481 2.85156C24.2555 2.85156 24.5555 2.94621 24.8072 3.12263C25.0589 3.29906 25.2502 3.54871 25.3551 3.83767L26.786 7.7472C27.9068 10.8128 29.6832 13.5969 31.9913 15.905C34.2993 18.213 37.0834 19.9895 40.149 21.1103L44.0556 22.5412C44.3445 22.646 44.5942 22.8373 44.7706 23.0891C44.947 23.3408 45.0417 23.6407 45.0417 23.9481C45.0417 24.2555 44.947 24.5555 44.7706 24.8072C44.5942 25.0589 44.3445 25.2502 44.0556 25.3551L40.149 26.786C37.0834 27.9068 34.2993 29.6832 31.9913 31.9913C29.6832 34.2993 27.9068 37.0834 26.786 40.149L25.3551 44.0556C25.2502 44.3445 25.0589 44.5942 24.8072 44.7706C24.5555 44.947 24.2555 45.0417 23.9481 45.0417C23.6407 45.0417 23.3408 44.947 23.0891 44.7706C22.8373 44.5942 22.646 44.3445 22.5412 44.0556L21.1103 40.149C19.9895 37.0834 18.213 34.2993 15.905 31.9913C13.5969 29.6832 10.8128 27.9068 7.7472 26.786L3.83767 25.3551C3.54871 25.2502 3.29906 25.0589 3.12263 24.8072C2.94621 24.5555 2.85156 24.2555 2.85156 23.9481C2.85156 23.6407 2.94621 23.3408 3.12263 23.0891C3.29906 22.8373 3.54871 22.646 3.83767 22.5412L7.7472 21.1103C10.8128 19.9895 13.5969 18.213 15.905 15.905C18.213 13.5969 19.9895 10.8128 21.1103 7.7472L22.5412 3.83767Z" fill="var(--ink)" />
          </svg>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.5412 3.83767C22.646 3.54871 22.8373 3.29906 23.0891 3.12263C23.3408 2.94621 23.6407 2.85156 23.9481 2.85156C24.2555 2.85156 24.5555 2.94621 24.8072 3.12263C25.0589 3.29906 25.2502 3.54871 25.3551 3.83767L26.786 7.7472C27.9068 10.8128 29.6832 13.5969 31.9913 15.905C34.2993 18.213 37.0834 19.9895 40.149 21.1103L44.0556 22.5412C44.3445 22.646 44.5942 22.8373 44.7706 23.0891C44.947 23.3408 45.0417 23.6407 45.0417 23.9481C45.0417 24.2555 44.947 24.5555 44.7706 24.8072C44.5942 25.0589 44.3445 25.2502 44.0556 25.3551L40.149 26.786C37.0834 27.9068 34.2993 29.6832 31.9913 31.9913C29.6832 34.2993 27.9068 37.0834 26.786 40.149L25.3551 44.0556C25.2502 44.3445 25.0589 44.5942 24.8072 44.7706C24.5555 44.947 24.2555 45.0417 23.9481 45.0417C23.6407 45.0417 23.3408 44.947 23.0891 44.7706C22.8373 44.5942 22.646 44.3445 22.5412 44.0556L21.1103 40.149C19.9895 37.0834 18.213 34.2993 15.905 31.9913C13.5969 29.6832 10.8128 27.9068 7.7472 26.786L3.83767 25.3551C3.54871 25.2502 3.29906 25.0589 3.12263 24.8072C2.94621 24.5555 2.85156 24.2555 2.85156 23.9481C2.85156 23.6407 2.94621 23.3408 3.12263 23.0891C3.29906 22.8373 3.54871 22.646 3.83767 22.5412L7.7472 21.1103C10.8128 19.9895 13.5969 18.213 15.905 15.905C18.213 13.5969 19.9895 10.8128 21.1103 7.7472L22.5412 3.83767Z" fill="var(--ink)" />
          </svg>
          <div className="container-1-2-4" />
          <svg width="1337" height="367" viewBox="0 0 1337 367" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect opacity="0.2" x="-171.215" y="-166.4" width="1506.77" height="532.356" rx="234.77" stroke="var(--ink)" strokeWidth="1.57037" />
          </svg>
          <CTASection />
          <Footer />
        </div>
      </div>
  );
}
