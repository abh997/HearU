import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:5000/api';

const ConsultantPage = () => {
  const [consultants, setConsultants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConsultant, setSelectedConsultant] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Fetch consultants from API
  useEffect(() => {
    fetchConsultants();
  }, []);

  const fetchConsultants = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/users?role=therapist,counselor`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setConsultants(data.data || mockConsultants);
      } else {
        setConsultants(mockConsultants);
      }
    } catch (error) {
      console.error('Error fetching consultants:', error);
      setConsultants(mockConsultants);
    } finally {
      setLoading(false);
    }
  };

  // Filter consultants
  const filteredConsultants = consultants.filter(consultant => {
    const matchesSpecialization = selectedSpecialization === 'all' || 
      consultant.specializations?.includes(selectedSpecialization);
    const matchesSearch = consultant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consultant.bio?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialization && matchesSearch;
  });

  const handleBookAppointment = (consultant) => {
    setSelectedConsultant(consultant);
    setShowBookingModal(true);
  };

  const specializations = [
    { id: 'all', name: 'All Specializations', icon: '✨', gradient: 'from-violet-500 to-purple-500' },
    { id: 'anxiety', name: 'Anxiety', icon: '😰', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'depression', name: 'Depression', icon: '💙', gradient: 'from-indigo-500 to-blue-500' },
    { id: 'stress', name: 'Stress', icon: '🧘', gradient: 'from-green-500 to-emerald-500' },
    { id: 'relationships', name: 'Relationships', icon: '💕', gradient: 'from-pink-500 to-rose-500' },
    { id: 'trauma', name: 'Trauma', icon: '🛡️', gradient: 'from-orange-500 to-amber-500' },
    { id: 'addiction', name: 'Addiction', icon: '🔗', gradient: 'from-red-500 to-pink-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-400/30 to-cyan-400/30 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/80 backdrop-blur-xl rounded-full border border-indigo-100 shadow-lg"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <span className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Find Your Perfect Match
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6"
            >
              <span className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent">
                Connect with Expert
              </span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Mental Health Professionals
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Browse our curated network of licensed therapists and counselors.
              <br className="hidden sm:block" />
              Find the perfect match for your unique journey to wellness.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto mb-12"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative flex items-center bg-white rounded-2xl shadow-xl overflow-hidden">
                  <span className="pl-6 text-2xl">🔍</span>
                  <input
                    type="text"
                    placeholder="Search by name, specialty, or approach..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-5 text-lg focus:outline-none bg-transparent"
                  />
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center items-center gap-8 sm:gap-16"
            >
              {[
                { number: `${consultants.length}+`, label: 'Expert Consultants' },
                { number: '98%', label: 'Client Satisfaction' },
                { number: '24/7', label: 'Available Support' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent"
          >
            Filter by Specialization
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {specializations.map((spec, index) => (
              <motion.button
                key={spec.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSpecialization(spec.id)}
                className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedSpecialization === spec.id
                    ? `bg-gradient-to-r ${spec.gradient} text-white shadow-lg shadow-${spec.gradient.split('-')[1]}-500/50`
                    : 'bg-white text-slate-700 hover:shadow-md border border-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-xl">{spec.icon}</span>
                  <span>{spec.name}</span>
                </span>
                {selectedSpecialization === spec.id && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r opacity-20 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Consultants Grid */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative w-20 h-20 mb-4">
                <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-600 font-medium">Finding the best consultants for you...</p>
            </div>
          ) : filteredConsultants.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No consultants found</h3>
              <p className="text-slate-600">Try adjusting your filters or search query</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredConsultants.map((consultant, index) => (
                  <ConsultantCard
                    key={consultant.id}
                    consultant={consultant}
                    index={index}
                    onBook={handleBookAppointment}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && selectedConsultant && (
          <BookingModal
            consultant={selectedConsultant}
            onClose={() => setShowBookingModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Consultant Card Component
const ConsultantCard = ({ consultant, index, onBook }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-50"></div>
      
      {/* Animated Gradient Border */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(45deg, #6366f1, #a855f7, #ec4899, #6366f1)',
          backgroundSize: '300% 300%',
        }}
        animate={isHovered ? {
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="absolute inset-[2px] bg-white rounded-3xl"></div>
      </motion.div>

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl">
              <img
                src={consultant.avatar || `https://ui-avatars.com/api/?name=${consultant.name}&background=random&size=200`}
                alt={consultant.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Status Badge */}
            <div className={`absolute -bottom-2 -right-2 px-2 py-1 rounded-full text-xs font-bold ${
              consultant.professionalInfo?.isAcceptingClients
                ? 'bg-gradient-to-r from-green-400 to-emerald-400 text-white'
                : 'bg-gradient-to-r from-orange-400 to-amber-400 text-white'
            } shadow-lg flex items-center gap-1`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span>{consultant.professionalInfo?.isAcceptingClients ? 'Available' : 'Busy'}</span>
            </div>
          </motion.div>

          {/* Badge */}
          <div className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
            <span className="text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {consultant.role === 'therapist' ? '🎓 Therapist' : '💼 Counselor'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-1">
              {consultant.name}
            </h3>
            <p className="text-sm text-slate-600">
              {consultant.professionalInfo?.qualifications?.[0] || 'Mental Health Professional'}
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span>⭐</span>
              <span className="font-semibold text-slate-700">4.9</span>
            </div>
            <div className="flex items-center gap-1">
              <span>💼</span>
              <span className="font-semibold text-slate-700">
                {consultant.professionalInfo?.yearsOfExperience || 5}+ Years
              </span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
            {consultant.bio || 'Experienced mental health professional dedicated to helping you achieve wellness and personal growth.'}
          </p>

          {/* Specializations */}
          <div className="flex flex-wrap gap-2">
            {(consultant.professionalInfo?.specializations || ['anxiety', 'stress']).slice(0, 3).map((spec, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.1 }}
                className="px-3 py-1 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 rounded-full text-xs font-semibold capitalize"
              >
                {spec}
              </motion.span>
            ))}
          </div>

          {/* Pricing */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Session Rate</p>
                <p className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ${consultant.professionalInfo?.sessionRate || 120}
                  <span className="text-sm text-slate-400 font-normal">/hr</span>
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-xl font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-300 group/btn"
            >
              <span className="flex items-center justify-center gap-2">
                View Profile
                <motion.span
                  animate={{ x: isHovered ? 3 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onBook(consultant)}
              disabled={!consultant.professionalInfo?.isAcceptingClients}
              className={`flex-1 px-4 py-3 rounded-xl font-bold text-white transition-all duration-300 ${
                consultant.professionalInfo?.isAcceptingClients
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-purple-500/50'
                  : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              {consultant.professionalInfo?.isAcceptingClients ? 'Book Session' : 'Not Available'}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Hover Overlay with Extra Info */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-indigo-600/95 to-purple-600/95 backdrop-blur-sm p-6 flex items-center justify-center"
          >
            <div className="text-white space-y-4">
              <h4 className="text-xl font-bold mb-4">Quick Info</h4>
              <div className="space-y-3">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-xl">
                    📅
                  </div>
                  <div>
                    <div className="text-xs opacity-80">Availability</div>
                    <div className="font-semibold">Mon, Wed, Fri</div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-xl">
                    🎯
                  </div>
                  <div>
                    <div className="text-xs opacity-80">Approach</div>
                    <div className="font-semibold">CBT, Mindfulness</div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-xl">
                    💬
                  </div>
                  <div>
                    <div className="text-xs opacity-80">Languages</div>
                    <div className="font-semibold">English, Spanish</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Booking Modal Component
const BookingModal = ({ consultant, onClose }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          therapist: consultant.id,
          appointmentDate: selectedDate,
          startTime: selectedTime,
          reason: reason,
          type: 'video'
        })
      });

      if (response.ok) {
        alert('Appointment booked successfully!');
        onClose();
      } else {
        alert('Failed to book appointment. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="relative p-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            ✕
          </button>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold mb-2">Book a Session</h2>
            <p className="text-indigo-100">Schedule your appointment with {consultant.name}</p>
          </motion.div>
        </div>

        {/* Form */}
        <form onSubmit={handleBooking} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Select Time
            </label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
            >
              <option value="">Choose a time slot</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Reason for Appointment
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe what you'd like to discuss..."
              rows="4"
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors resize-none"
            ></textarea>
          </div>

          <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Session Rate:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ${consultant.professionalInfo?.sessionRate || 120}/hour
              </span>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Booking...
              </span>
            ) : (
              'Confirm Booking'
            )}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

// Mock data
const mockConsultants = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    role: 'therapist',
    bio: 'Specialized in anxiety, depression, and stress management with over 10 years of experience helping clients achieve their wellness goals.',
    avatar: null,
    professionalInfo: {
      specializations: ['anxiety', 'depression', 'stress'],
      yearsOfExperience: 10,
      qualifications: ['PhD in Clinical Psychology'],
      sessionRate: 150,
      isAcceptingClients: true
    }
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'counselor',
    bio: 'Compassionate counselor focusing on relationship issues, family therapy, and personal growth.',
    avatar: null,
    professionalInfo: {
      specializations: ['relationships', 'trauma', 'stress'],
      yearsOfExperience: 7,
      qualifications: ['MS in Counseling Psychology'],
      sessionRate: 120,
      isAcceptingClients: true
    }
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    role: 'therapist',
    bio: 'Expert in trauma-informed care and EMDR therapy, dedicated to helping survivors heal and thrive.',
    avatar: null,
    professionalInfo: {
      specializations: ['trauma', 'anxiety', 'depression'],
      yearsOfExperience: 12,
      qualifications: ['PhD in Psychology', 'EMDR Certified'],
      sessionRate: 175,
      isAcceptingClients: true
    }
  },
  {
    id: 4,
    name: 'James Williams',
    role: 'counselor',
    bio: 'Specializing in addiction recovery and behavioral change with a holistic approach to wellness.',
    avatar: null,
    professionalInfo: {
      specializations: ['addiction', 'stress', 'relationships'],
      yearsOfExperience: 8,
      qualifications: ['Licensed Mental Health Counselor'],
      sessionRate: 110,
      isAcceptingClients: false
    }
  },
  {
    id: 5,
    name: 'Dr. Aisha Patel',
    role: 'therapist',
    bio: 'Multicultural therapist specializing in identity, acculturation, and intergenerational trauma.',
    avatar: null,
    professionalInfo: {
      specializations: ['trauma', 'relationships', 'anxiety'],
      yearsOfExperience: 9,
      qualifications: ['PhD in Counseling Psychology'],
      sessionRate: 140,
      isAcceptingClients: true
    }
  },
  {
    id: 6,
    name: 'David Kim',
    role: 'counselor',
    bio: 'Experienced in cognitive behavioral therapy and mindfulness-based stress reduction techniques.',
    avatar: null,
    professionalInfo: {
      specializations: ['stress', 'anxiety', 'depression'],
      yearsOfExperience: 6,
      qualifications: ['Licensed Professional Counselor'],
      sessionRate: 115,
      isAcceptingClients: true
    }
  }
];

export default ConsultantPage;