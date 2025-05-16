import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin,
  FiMail,
  FiPhone,
  FiMapPin 
} from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Colleges', path: '/college' },
        { name: 'Login', path: '/login' },
        { name: 'Sign Up', path: '/signup' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Help Center', path: '#' },
        { name: 'Event Guidelines', path: '#' },
        { name: 'Privacy Policy', path: '#' },
        { name: 'Terms of Service', path: '#' },
        { name: 'FAQs', path: '#' },
      ]
    },
    {
      title: 'For Organizers',
      links: [
        { name: 'Create Event', path: '#' },
        { name: 'Organizer Dashboard', path: '#' },
        { name: 'Success Stories', path: '#' },
        { name: 'Resources', path: '#' },
        { name: 'Affiliate Program', path: '#' },
      ]
    }
  ];

  const socialLinks = [
    { icon: <FiFacebook />, url: 'https://facebook.com' },
    { icon: <FiTwitter />, url: 'https://twitter.com' },
    { icon: <FiInstagram />, url: 'https://instagram.com' },
    { icon: <FiLinkedin />, url: 'https://linkedin.com' },
  ];

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo and About */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary-light to-accent-light text-transparent bg-clip-text">
                BookMyEvent
              </h3>
            </Link>
            <p className="text-neutral-400 mb-6 max-w-md text-sm">
              The ultimate platform for discovering and booking campus events, connecting students and organizations. Find, book, and attend the best events on your campus.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-white transition-colors duration-200 p-2 rounded-full hover:bg-neutral-800"
                  aria-label={`Visit our social media ${index+1}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, index) => (
            <div key={index} className="col-span-1">
              <h4 className="text-base font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      to={link.path}
                      className="text-neutral-400 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Information */}
      <div className="border-t border-neutral-800 py-8">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 text-sm text-neutral-400">
              <a href="mailto:info@bookmyevent.com" className="flex items-center hover:text-white transition-colors">
                <FiMail className="mr-2" />
                <span>info@bookmyevent.com</span>
              </a>
              <a href="tel:+15551234567" className="flex items-center hover:text-white transition-colors">
                <FiPhone className="mr-2" />
                <span>+1 (555) 123-4567</span>
              </a>
              <div className="flex items-center">
                <FiMapPin className="mr-2" />
                <span>123 Campus Ave, College Town</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-black py-4">
        <div className="container-custom">
          <div className="text-center text-sm text-neutral-500">
            <p>© {currentYear} BookMyEvent. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 