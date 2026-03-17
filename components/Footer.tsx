import React from "react";

const Footer = () => {
  return (
<footer className="bg-slate-900 text-gray-400 py-12 border-t border-neutral-800">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
    
    {/* About Us Section */}
    <div>
      <h3 className="text-white text-lg font-bold mb-4">About Us</h3>
      <p className="text-sm leading-relaxed">
        My School is a premier institution dedicated to teaching the art and
        science of music. We nurture talent from the ground up, fostering a
        vibrant community of musicians.
      </p>
    </div>

    {/* Quick Links Section */}
    <div>
      <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
      <ul className="space-y-2">
        <li><a href="/" className="hover:text-white transition-colors duration-300">Home</a></li>
        <li><a href="/about" className="hover:text-white transition-colors duration-300">About</a></li>
        <li><a href="/courses" className="hover:text-white transition-colors duration-300">Courses</a></li>
        <li><a href="/contact" className="hover:text-white transition-colors duration-300">Contact</a></li>
      </ul>
    </div>

    {/* Follow Us Section */}
    <div>
      <h3 className="text-white text-lg font-bold mb-4">Follow Us</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-white transition-colors duration-300">Facebook</a></li>
        <li><a href="#" className="hover:text-white transition-colors duration-300">Twitter</a></li>
        <li><a href="#" className="hover:text-white transition-colors duration-300">Instagram</a></li>
      </ul>
    </div>

    {/* Contact Us Section */}
    <div>
      <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
      <ul className="text-sm space-y-2">
        <li>New Delhi, India</li>
        <li>Delhi 110001</li>
        <li>Email: <span className="hover:text-white cursor-pointer">nhiBtaunga@gmail.com</span></li>
        <li>Phone: (123) 745-896</li>
      </ul>
    </div>
  </div>

  {/* Copyright Section */}
  <div className="mt-12 border-t border-neutral-800 pt-8 text-center">
    <p className="text-xs">© 2024 Music School. All rights reserved.</p>
  </div>
</footer>
  );
};

export default Footer;
