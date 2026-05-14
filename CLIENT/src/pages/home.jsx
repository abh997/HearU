import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Main App Component with Routing
const MentalHealthApp = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div>
      {currentPage === "home" && <HomePage navigate={navigate} />}
      {currentPage === "services" && <ServicesPage navigate={navigate} />}
      {currentPage === "about" && <AboutPage navigate={navigate} />}
      {currentPage === "contact" && <ContactPage navigate={navigate} />}
    </div>
  );
};

// Navigation Component
const Navigation = ({ currentPage }) => {
    const navigate = useNavigate()
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("home")}
          >
            <svg width="40" height="40" viewBox="0 0 50 50" fill="none">
              <circle
                cx="25"
                cy="25"
                r="23"
                stroke="#7c3aed"
                strokeWidth="3"
                opacity="0.3"
              />
              <path
                d="M25 10 C15 10, 12 20, 12 25 C12 35, 20 40, 25 40 C30 40, 38 35, 38 25 C38 20, 35 10, 25 10"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="20" cy="22" r="2" fill="#7c3aed" />
              <circle cx="30" cy="22" r="2" fill="#7c3aed" />
              <path
                d="M18 30 Q25 35, 32 30"
                stroke="#7c3aed"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              MindCare
            </span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <button
              onClick={() => navigate("home")}
              className={`font-medium cursor-pointer transition ${currentPage === "home" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"}`}
            >
              Home
            </button>
            <button
              onClick={() => navigate("services")}
              className={`font-medium cursor-pointer transition ${currentPage === "services" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"}`}
            >
              Services
            </button>
            <button
              onClick={() => navigate("about")}
              className={`font-medium cursor-pointer transition ${currentPage === "about" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"}`}
            >
              About
            </button>
            <button
              onClick={() => navigate("contact")}
              className={`font-medium cursor-pointer transition ${currentPage === "contact" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"}`}
            >
              Contact
            </button>
            <button onClick={() => {navigate('/auth')}} className="px-6 cursor-pointer py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-300 transition-all">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = ({ navigate }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="30" height="30" viewBox="0 0 50 50" fill="none">
                <circle
                  cx="25"
                  cy="25"
                  r="23"
                  stroke="#7c3aed"
                  strokeWidth="3"
                  opacity="0.3"
                />
                <path
                  d="M25 10 C15 10, 12 20, 12 25 C12 35, 20 40, 25 40 C30 40, 38 35, 38 25 C38 20, 35 10, 25 10"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-xl font-bold text-white">MindCare</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing compassionate mental health support to help you thrive.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate("services")}
                  className="hover:text-purple-400 transition"
                >
                  Therapy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("services")}
                  className="hover:text-purple-400 transition"
                >
                  Group Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("services")}
                  className="hover:text-purple-400 transition"
                >
                  Crisis Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("services")}
                  className="hover:text-purple-400 transition"
                >
                  Resources
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate("about")}
                  className="hover:text-purple-400 transition"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("about")}
                  className="hover:text-purple-400 transition"
                >
                  Our Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("contact")}
                  className="hover:text-purple-400 transition"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button className="hover:text-purple-400 transition">
                  Help Center
                </button>
              </li>
              <li>
                <button className="hover:text-purple-400 transition">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button className="hover:text-purple-400 transition">
                  Terms of Service
                </button>
              </li>
              <li>
                <button className="hover:text-purple-400 transition">
                  Crisis Hotline
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-sm">© 2024 MindCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// HOME PAGE
const HomePage = ({ navigate }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      text: "MindCare has been a lifeline for me. The therapists are compassionate and truly understand what I'm going through.",
      avatar: "👩‍💼",
    },
    {
      name: "Michael Chen",
      role: "Patient",
      text: "Finally found a platform that makes mental health support accessible and judgment-free. Highly recommend!",
      avatar: "👨‍💻",
    },
    {
      name: "Emily Davis",
      role: "Patient",
      text: "The 24/7 availability means I can get help whenever I need it. This service has changed my life.",
      avatar: "👩‍🎓",
    },
  ];

  const services = [
    {
      icon: "💬",
      title: "Therapy Sessions",
      description: "One-on-one sessions with licensed therapists",
    },
    {
      icon: "👥",
      title: "Group Support",
      description: "Connect with others in a safe space",
    },
    {
      icon: "📱",
      title: "Crisis Support",
      description: "Immediate help available 24/7",
    },
  ];

  return (
    <div className="bg-gray-50">
      <Navigation navigate={navigate} currentPage="home" />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                You Don't Have to Face It{" "}
                <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                  Alone
                </span>
              </h1>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                Professional mental health support that's accessible,
                affordable, and available whenever you need it.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-white cursor-pointer text-purple-600 rounded-xl font-semibold hover:bg-opacity-90 transition-all hover:shadow-xl">
                  Start Free Trial
                </button>
                <button
                  onClick={() => navigate("services")}
                  className="px-8 py-4 bg-white cursor-pointer text-purple-600 rounded-xl font-semibold hover:bg-opacity-90 transition-all hover:shadow-xl"
                >
                  Learn More
                </button>
              </div>
              <div className="flex gap-8 mt-12">
                <div>
                  <div className="text-3xl font-bold">10k+</div>
                  <div className="text-purple-200 text-sm">Happy Patients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-purple-200 text-sm">
                    Expert Therapists
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold">4.9★</div>
                  <div className="text-purple-200 text-sm">User Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                    <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-2xl text-white">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Confidential & Secure
                      </div>
                      <div className="text-sm text-gray-700">
                        Your privacy is protected
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                    <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-2xl text-white">
                      💬
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        24/7 Availability
                      </div>
                      <div className="text-sm text-gray-700">
                        Support anytime, anywhere
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                    <div className="w-12 h-12 bg-purple-400 rounded-full flex items-center justify-center text-2xl text-white">
                      🎯
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Personalized Care
                      </div>
                      <div className="text-sm text-gray-700">
                        Tailored to your needs
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
        `}</style>
      </section>

      {/* Quick Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We{" "}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Help You
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-purple-100"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate("services")}
              className="px-8 py-4 cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Stories of{" "}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Hope
              </span>
            </h2>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="text-6xl text-purple-600 mb-6">"</div>
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed italic">
              {testimonials[activeTestimonial].text}
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full flex items-center justify-center text-3xl">
                {testimonials[activeTestimonial].avatar}
              </div>
              <div>
                <div className="font-bold text-lg">
                  {testimonials[activeTestimonial].name}
                </div>
                <div className="text-gray-600">
                  {testimonials[activeTestimonial].role}
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                    index === activeTestimonial
                      ? "bg-purple-600 w-8"
                      : "bg-gray-300 hover:bg-purple-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
};

// SERVICES PAGE
const ServicesPage = () => {
  const navigate = useNavigate()
  const allServices = [
    {
      icon: "💬",
      title: "Individual Therapy",
      description:
        "One-on-one sessions with licensed therapists tailored to your specific needs and goals",
      features: [
        "Personalized treatment plans",
        "Flexible scheduling",
        "Licensed professionals",
      ],
    },
    {
      icon: "👥",
      title: "Group Therapy",
      description:
        "Connect with others who understand your journey in supportive group sessions",
      features: [
        "Peer support",
        "Shared experiences",
        "Professional facilitation",
      ],
    },
    {
      icon: "📱",
      title: "Crisis Support",
      description: "Immediate help available 24/7 when you need it most",
      features: [
        "24/7 availability",
        "Immediate response",
        "Trained crisis counselors",
      ],
    },
    {
      icon: "🧘",
      title: "Wellness Programs",
      description:
        "Holistic approaches including meditation, mindfulness, and stress management",
      features: [
        "Guided meditation",
        "Stress reduction",
        "Self-care techniques",
      ],
    },
    {
      icon: "💑",
      title: "Couples Therapy",
      description:
        "Strengthen relationships and improve communication with your partner",
      features: [
        "Relationship building",
        "Conflict resolution",
        "Communication skills",
      ],
    },
    {
      icon: "🎯",
      title: "Goal-Based Coaching",
      description:
        "Work with professionals to set and achieve your mental wellness goals",
      features: [
        "Personalized goals",
        "Progress tracking",
        "Accountability support",
      ],
    },
  ];

  return (
    <div className="bg-gray-50">
      <Navigation navigate={navigate} currentPage="services" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Comprehensive mental health services designed to support your unique
            journey to wellness
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="mt-6 w-full cursor-pointer px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Take the first step towards better mental health today
          </p>
          <button onClick={() => {navigate('/consultant')}} className="px-10 py-4 bg-white text-purple-600 rounded-xl font-semibold text-lg hover:bg-opacity-90 transition-all">
            Book a Consultation
          </button>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
};

// ABOUT PAGE
const AboutPage = ({ navigate }) => {
  const team = [
    { name: "Dr. Sarah Miller", role: "Clinical Director", avatar: "👩‍⚕️" },
    { name: "Dr. James Wilson", role: "Lead Therapist", avatar: "👨‍⚕️" },
    { name: "Dr. Emily Chen", role: "Child Psychologist", avatar: "👩‍🔬" },
    { name: "Dr. Michael Brown", role: "Crisis Counselor", avatar: "👨‍💼" },
  ];

  return (
    <div className="bg-gray-50">
      <Navigation navigate={navigate} currentPage="about" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About MindCare
          </h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Dedicated to making mental health support accessible to everyone
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our{" "}
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            At MindCare, we believe everyone deserves access to quality mental
            health support. Our mission is to break down barriers and provide
            compassionate, professional care that fits into your life.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            We combine cutting-edge technology with human empathy to create a
            safe, supportive environment where you can heal, grow, and thrive.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-3">Privacy First</h3>
              <p className="text-gray-600">
                Your confidentiality and security are our top priorities
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="text-2xl font-bold mb-3">Compassion</h3>
              <p className="text-gray-600">
                We treat every person with kindness and understanding
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards of professional care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full flex items-center justify-center text-6xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
};

// CONTACT PAGE
const ContactPage = ({ navigate }) => {
  return (
    <div className="bg-gray-50">
      <Navigation navigate={navigate} currentPage="contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-purple-100">
            We're here to help. Reach out anytime.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  className="px-4 py-3.5 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-600"
                  placeholder="Your name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  className="px-4 py-3.5 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-600"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 mb-8">
              <label className="text-sm font-semibold text-gray-700">
                Message
              </label>
              <textarea
                rows="6"
                className="px-4 py-3.5 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-600"
                placeholder="How can we help you?"
              />
            </div>
            <button className="w-full px-8 cursor-pointer py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all">
              Send Message
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="text-gray-600">support@mindcare.com</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className="text-gray-600">1-800-MINDCARE</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚨</div>
              <h3 className="font-bold text-lg mb-2">Crisis Line</h3>
              <p className="text-gray-600">Available 24/7</p>
            </div>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
};

export default MentalHealthApp;
