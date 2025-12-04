import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo } from '../data/mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  const quickLinks = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'من نحن', href: '#about' },
    { label: 'الخدمات', href: '#services' },
    { label: 'الغرف', href: '#rooms' },
    { label: 'المعرض', href: '#gallery' },
    { label: 'تواصل معنا', href: '#contact' }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 space-x-reverse">
              <img 
                src="/logo.png" 
                alt="برج السفينة" 
                className="w-14 h-14 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">برج السفينة</h3>
                <p className="text-xs text-amber-400">السياحي</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              فندق وأجنحة فاخر في قلب عدن، يقدم تجربة ضيافة ملكية مع خدمات متميزة.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/5 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-400 hover:text-amber-400 transition-colors duration-300 flex items-center space-x-2 space-x-reverse group"
                  >
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 space-x-reverse text-gray-400">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-amber-400 transition-colors" dir="ltr">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3 space-x-reverse text-gray-400">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-amber-400 transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3 space-x-reverse text-gray-400">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">اشترك في نشرتنا</h4>
            <p className="text-gray-400 mb-4">
              احصل على آخر العروض والأخبار
            </p>
            <div className="flex space-x-2 space-x-reverse">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-amber-400 transition-colors text-sm"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg">
                إرسال
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} برج السفينة السياحي. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center space-x-6 space-x-reverse text-sm text-gray-400">
              <a href="#" className="hover:text-amber-400 transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="hover:text-amber-400 transition-colors">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;