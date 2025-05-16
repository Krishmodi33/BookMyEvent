import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./Home.css";
import pic from "../../images/eve1.jpg";
import image from "../../images/eve2.jpg";
import eventimg from "../../images/eve3.jpg";
import { eventData } from '../../assets/data/data';
import { IoCalendarOutline } from "react-icons/io5";
import { CiLocationOn, CiUser } from "react-icons/ci";
import { FaArrowRight } from 'react-icons/fa';
import { MdOutlineWorkspacePremium } from 'react-icons/md';
import { TfiCup } from 'react-icons/tfi';
import { PiSuitcaseSimpleThin } from 'react-icons/pi';
import { getMaxWidth } from '../../components/maxWidth/maxWidth';
import { ImageComponent } from '../../components/imageComponent/Image';

// Images - using existing imports
import eve1 from "../../images/eve1.jpg";
import eve2 from "../../images/eve2.jpg";
import eve3 from "../../images/eve3.jpg";

// Icons
import { FiCalendar, FiMapPin, FiSearch, FiClock, FiCreditCard, FiCheckCircle } from 'react-icons/fi';
import { BiCategory } from 'react-icons/bi';
import { MdOutlineEventSeat, MdOutlineEmojiEvents, MdOutlinePeople } from 'react-icons/md';
import { HiOutlineAcademicCap, HiOutlineTicket } from 'react-icons/hi';

const HomePage = () => {
  const { currentUser } = useContext(AuthContext);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "BookMyEvent - Discover & Book Campus Events";
  }, []);

  const upcomingEvents = [
    {
      id: 1,
      title: "Tech Conference 2025",
      date: "March 15, 2025",
      location: "Main Campus Auditorium",
      category: "Technology",
      image: "https://th.bing.com/th/id/OIP.o8d0STltT9yqVBNZrR96DgHaE8?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7"
    },
    {
      id: 2,
      title: "Music Festival",
      date: "March 22, 2025",
      location: "Central Park",
      category: "Cultural",
      image: "https://th.bing.com/th/id/OIP.3bc1zvRgXWp5Mv3eIGX7BwHaEH?pid=ImgDet&w=474&h=263&rs=1"
    },
    {
      id: 3,
      title: "Career Fair",
      date: "April 5, 2025",
      location: "Business School Building",
      category: "Career",
      image: "https://th.bing.com/th/id/OIP.wkEPc18idrMPj2ZbqkWC6gHaE6?rs=1&pid=ImgDetMain"
    }
  ];

  const categories = [
    { name: "Academic", icon: <HiOutlineAcademicCap className="text-2xl" />, color: "bg-blue-100 text-blue-600" },
    { name: "Cultural", icon: <MdOutlineEmojiEvents className="text-2xl" />, color: "bg-purple-100 text-purple-600" },
    { name: "Sports", icon: <BiCategory className="text-2xl" />, color: "bg-green-100 text-green-600" },
    { name: "Technology", icon: <MdOutlineEventSeat className="text-2xl" />, color: "bg-indigo-100 text-indigo-600" },
    { name: "Arts", icon: <FiClock className="text-2xl" />, color: "bg-pink-100 text-pink-600" },
    { name: "Career", icon: <HiOutlineTicket className="text-2xl" />, color: "bg-amber-100 text-amber-600" },
  ];

  const features = [
    {
      title: "Discover Events",
      description: "Find events tailored to your preferences with advanced filtering options.",
      icon: <FiSearch className="text-2xl" />,
      path: currentUser ? `/dashboard/StudentDashboard/${currentUser.uid}` : "/login"
    },
    {
      title: "Book Tickets",
      description: "Easily register and book tickets with secure payment processing.",
      icon: <HiOutlineTicket className="text-2xl" />,
      path: "/event/clean"
    },
    {
      title: "AI Chatbot",
      description: "Get instant assistance with our intelligent chatbot to help find events.",
      icon: <MdOutlinePeople className="text-2xl" />,
      path: "/chat"
    },
    {
      title: "Connect with Communities",
      description: "Join clubs and societies to enhance your campus life and build networks.",
      icon: <FiCreditCard className="text-2xl" />,
      path: "/chat/:chatRoomId"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Student",
      text: "BookMyEvent has completely transformed how I discover campus events. The interface is intuitive and I never miss important happenings anymore!",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Club President",
      text: "As a club organizer, this platform has made it so much easier to reach students and manage our event registrations. Highly recommended!",
    },
    {
      id: 3,
      name: "Jessica Miller",
      role: "Faculty Member",
      text: "I use BookMyEvent to promote department seminars and workshops. The analytics provided help us understand our audience better.",
    }
  ];

  let today = new Date().toISOString().slice(0, 10);
  const maxWidth = getMaxWidth();
  const containerStyle = maxWidth === "xl" ? { width: '70%' } : { width: '80%' };

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-900 dark:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-0 relative overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2 text-center md:text-left animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
                Discover Events, Connect with Communities
              </h1>
              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 mb-8 max-w-2xl">
                Join us to explore exciting events, clubs, and more on your campus. Register now and never miss an event again!
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
            {currentUser ? (
                  <Link to={`/dashboard/StudentDashboard/${currentUser.uid}`} className="btn btn-primary px-6 py-3 text-base">
                    Explore Now
                  </Link>
            ) : (
              <>
                    <Link to="/signup" className="btn btn-primary px-6 py-3 text-base">
                      Get Started
                    </Link>
                    <Link to="/events" className="btn btn-secondary px-6 py-3 text-base">
                      Browse Events
                    </Link>
              </>
            )}
              </div>
            </div>

            <div className="w-full md:w-1/2 relative h-[300px] md:h-[400px] animate-slide-up">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[400px] h-[250px] md:h-[350px]">
                <img 
                  src={eve1} 
                  alt="Event illustration" 
                  className="absolute w-3/4 h-auto object-cover rounded-lg shadow-xl -rotate-6 -left-4 top-0 border-4 border-white dark:border-neutral-800 z-10"
                />
                <img 
                  src={eve2} 
                  alt="Event illustration" 
                  className="absolute w-3/4 h-auto object-cover rounded-lg shadow-xl rotate-6 -right-4 top-10 border-4 border-white dark:border-neutral-800 z-20"
                />
                <img 
                  src={eve3} 
                  alt="Event illustration" 
                  className="absolute w-3/4 h-auto object-cover rounded-lg shadow-xl -rotate-3 left-10 bottom-0 border-4 border-white dark:border-neutral-800 z-30"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-white dark:bg-neutral-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="stat-card flex flex-col items-center p-6 rounded-lg bg-neutral-50 dark:bg-neutral-700 shadow-sm hover:shadow-md transition-all animate-fade-in">
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-center">Events Hosted</p>
            </div>
            
            <div className="stat-card flex flex-col items-center p-6 rounded-lg bg-neutral-50 dark:bg-neutral-700 shadow-sm hover:shadow-md transition-all animate-fade-in" style={{animationDelay: '100ms'}}>
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-center">Active Users</p>
            </div>
            
            <div className="stat-card flex flex-col items-center p-6 rounded-lg bg-neutral-50 dark:bg-neutral-700 shadow-sm hover:shadow-md transition-all animate-fade-in" style={{animationDelay: '200ms'}}>
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">150+</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-center">Campus Clubs</p>
            </div>
            
            <div className="stat-card flex flex-col items-center p-6 rounded-lg bg-neutral-50 dark:bg-neutral-700 shadow-sm hover:shadow-md transition-all animate-fade-in" style={{animationDelay: '300ms'}}>
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-center">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Events Section */}
      <section id="trending" className="py-16 md:py-24">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              Trending This Week
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={event.id}
                className="bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-white dark:bg-neutral-800 px-3 py-1 rounded-full text-xs font-medium text-primary">
                    {event.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
                      <FiCalendar className="mr-2" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
                      <FiMapPin className="mr-2" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Link
                    to={currentUser ? `/dashboard/StudentDashboard/${currentUser.uid}` : "/login"}
                    className="btn btn-primary w-full text-center py-2"
                  >
                    View Details
                  </Link>
                </div>
          </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to={currentUser ? `/dashboard/StudentDashboard/${currentUser.uid}` : "/login"}
              className="btn btn-secondary px-6 py-3"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-white dark:bg-neutral-800">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              Features
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-neutral-50 dark:bg-neutral-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-all group animate-fade-in"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <Link to={feature.path} className="block h-full">
                  <div className="flex flex-col h-full">
                    <div className="w-12 h-12 rounded-lg bg-primary bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                      {feature.icon}
              </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-300 text-sm flex-grow">
                      {feature.description}
                    </p>
                </div>
                </Link>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              How It Works
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center space-y-8 md:space-y-0 md:space-x-4">
            {[
              { step: 1, title: "Create Account", desc: "Sign up and build your profile with preferences and interests." },
              { step: 2, title: "Discover Events", desc: "Browse and search for events that match your interests." },
              { step: 3, title: "Book & Pay", desc: "Reserve your spot and pay securely through our platform." },
              { step: 4, title: "Attend & Enjoy", desc: "Get reminders and digital tickets for seamless entry." }
            ].map((item, index) => (
              <div
                key={item.step}
                className="relative flex-1 text-center px-4 animate-fade-in"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-300 text-sm">
                    {item.desc}
                  </p>
          </div>

                {/* Connecting line between steps */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-neutral-200 dark:bg-neutral-700" style={{ transform: 'translateX(50%)' }}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="event-categories" className="py-16 md:py-24 bg-white dark:bg-neutral-800">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              Event Categories
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="flex flex-col items-center justify-center p-4 rounded-xl hover:shadow-md transition-all cursor-pointer animate-fade-in"
                style={{animationDelay: `${index * 50}ms`}}
              >
                <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mb-3`}>
                  {category.icon}
                </div>
                <h3 className="text-base font-medium">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              What Our Users Say
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white dark:bg-neutral-800 p-6 rounded-xl shadow-md relative animate-fade-in"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 text-5xl text-primary opacity-20">
                  "
                </div>
                <p className="text-neutral-600 dark:text-neutral-300 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center text-neutral-500 dark:text-neutral-300 font-medium">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 animate-slide-up">
              Ready to Discover Amazing Events?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 animate-fade-in" style={{animationDelay: '100ms'}}>
              Join thousands of students and organizations who use BookMyEvent to create unforgettable experiences.
            </p>
            <div className="animate-fade-in" style={{animationDelay: '200ms'}}>
              {currentUser ? (
                <Link
                  to={`/dashboard/StudentDashboard/${currentUser.uid}`}
                  className="btn bg-white text-primary hover:bg-neutral-100 focus:ring-white px-8 py-3 text-base"
                >
                  Explore Events
                </Link>
              ) : (
                <Link
                  to="/signup"
                  className="btn bg-white text-primary hover:bg-neutral-100 focus:ring-white px-8 py-3 text-base"
                >
                  Get Started for Free
                </Link>
              )}
    </div>
    </div>
    </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 px-4 md:px-0">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2 my-5 md:my-0 animate-slide-up">
              <ImageComponent img={pic} className="w-full object-cover rounded-lg" />
    </div>
            <div className="w-full md:w-1/2 animate-fade-in">
              <p className="text-[var(--clr-primary)] text-xs font-bold tracking-widest mt-3">ABOUT US</p>
              <h1 className="text-4xl md:text-4xl font-bold my-4 text-black">We Are The Best Event Management Company</h1>
              <p className="text-[var(--text-secondary)] mb-5 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. </p>
              <Link to="/about" className="bg-[var(--clr-primary)] hover:bg-opacity-90 text-white text-xs font-bold rounded-lg px-3 py-2">Read More</Link>
    </div>
    </div>
  </div>
</section>

      {/* Services Section */}
      <section className="py-16 md:py-24 px-4 md:px-0">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            <div className="service-card border border-black/5 hover:border-[var(--clr-primary)] p-5 rounded-lg transition-all animate-scale-in">
              <div className="flex">
                <div className="h-12 w-12 bg-[var(--clr-primary)] rounded-lg flex justify-center items-center text-white">01</div>
                <h2 className="text-2xl font-bold text-black ml-3">Event Planning</h2>
              </div>
              <p className="text-[var(--text-secondary)] mt-5 mb-8 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
              <div className="flex justify-between">
                <p className="text-[var(--clr-primary)] text-sm font-medium">View Details</p>
                <div className="text-[var(--clr-primary)]">
                  <FaArrowRight />
                </div>
              </div>
            </div>
            <div className="service-card border border-black/5 hover:border-[var(--clr-primary)] p-5 rounded-lg transition-all animate-scale-in" style={{animationDelay: '0.1s'}}>
              <div className="flex">
                <div className="h-12 w-12 bg-[var(--clr-primary)] rounded-lg flex justify-center items-center text-white">02</div>
                <h2 className="text-2xl font-bold text-black ml-3">Venue Selection</h2>
              </div>
              <p className="text-[var(--text-secondary)] mt-5 mb-8 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
              <div className="flex justify-between">
                <p className="text-[var(--clr-primary)] text-sm font-medium">View Details</p>
                <div className="text-[var(--clr-primary)]">
                  <FaArrowRight />
                </div>
              </div>
            </div>
            <div className="service-card border border-black/5 hover:border-[var(--clr-primary)] p-5 rounded-lg transition-all animate-scale-in" style={{animationDelay: '0.2s'}}>
              <div className="flex">
                <div className="h-12 w-12 bg-[var(--clr-primary)] rounded-lg flex justify-center items-center text-white">03</div>
                <h2 className="text-2xl font-bold text-black ml-3">Event Marketing</h2>
              </div>
              <p className="text-[var(--text-secondary)] mt-5 mb-8 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
              <div className="flex justify-between">
                <p className="text-[var(--clr-primary)] text-sm font-medium">View Details</p>
                <div className="text-[var(--clr-primary)]">
                  <FaArrowRight />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16 md:py-24 px-4 md:px-0">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-slide-up">
              Upcoming Events
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {eventData.slice(0, 3).map((event, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="h-40 overflow-hidden">
                  <ImageComponent img={eventimg} className="w-full h-full object-cover hover:scale-110 transition-all duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex gap-5 text-xs text-[var(--text-secondary)]">
                    <div className="flex items-center">
                      <IoCalendarOutline className="mr-1" />
                      <p>{event.date}</p>
                    </div>
                    <div className="flex items-center">
                      <CiLocationOn className="mr-1" />
                      <p>{event.location}</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold my-3">{event.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-5">{event.description}</p>
                  <div className="flex justify-between">
                    <p className="text-[var(--clr-primary)] text-sm font-medium">$100 - $500</p>
                    <Link to={`/events/${event.id}`} className="text-[var(--clr-primary)]">
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
          </div>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <Link to="/events" className="flex items-center gap-2 border text-sm font-medium hover:bg-[var(--clr-primary)] hover:text-white border-[var(--clr-primary)] text-[var(--clr-primary)] px-4 py-2 rounded-lg transition-all">View All Events <FaArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 md:py-24 px-4 md:px-0">
        <div className="bg-[var(--clr-primary)] text-white p-5 md:p-10 rounded-xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="md:w-3/5 mb-10 md:mb-0">
              <p className="text-xs font-bold tracking-widest mt-3">BOOK YOUR EVENT</p>
              <h1 className="text-4xl font-bold my-4">Ready to Book Your Event?</h1>
              <p className="text-sm mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi.</p>
            </div>
            <div>
              <Link to="/events" className="bg-white text-xs font-bold text-[var(--clr-primary)] hover:bg-opacity-90 px-4 py-2 rounded-lg transition-all">Explore Events</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;