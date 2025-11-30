import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, Target, Award } from 'lucide-react';
const About: React.FC = () => {
  const teamMembers = [
    {
      name: 'Rahul Sharma',
      id: 'CS2021001',
      role: 'Frontend Developer',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    {
      name: 'Priya Patel',
      id: 'CS2021002',
      role: 'UI/UX Designer',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      name: 'Amit Kumar',
      id: 'CS2021003',
      role: 'Backend Developer',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg'
    },
    {
      name: 'Sneha Gupta',
      id: 'CS2021004',
      role: 'Data Analyst',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To make property enhancement accessible and affordable for Indian middle-class families through innovative solutions.'
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'We understand the unique needs and budget constraints of middle-class homeowners in India.'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'All our recommendations are researched and validated to ensure maximum value for your investment.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About PropertyValue+
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a dedicated team of students passionate about helping Indian families enhance their homes and increase property values through smart, affordable solutions.
          </p>
        </motion.div>

        {/* Values Section */}
        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-900 mb-12"
          >
            Our Values
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-6">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-900 mb-12"
          >
            Meet Our Team
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-2">
                    {member.id}
                  </p>
                  <p className="text-gray-600">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mentor Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <GraduationCap size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Our Mentor</h2>
          <h3 className="text-2xl font-semibold mb-2">Dr. M. Bhaskar</h3>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Under the guidance of Dr. M. Bhaskar, our team has developed comprehensive solutions for property enhancement that are both practical and affordable for Indian households.
          </p>
        </motion.section>

        {/* Project Impact */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Project Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Families Helped</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">₹50L+</div>
              <div className="text-gray-600">Property Value Added</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-purple-600 mb-2">25+</div>
              <div className="text-gray-600">Enhancement Ideas</div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;