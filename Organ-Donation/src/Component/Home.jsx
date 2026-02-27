import React, { useState } from "react";

const Home = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "Who can become an organ donor in Kenya?",
      answer:
        "Any Kenyan citizen or resident aged 18 years and above can register as an organ donor. Those under 18 can register with parental or guardian consent. There are no strict age limits - medical professionals assess suitability at the time of donation.",
    },
    {
      question: "Does organ donation conflict with my religion or culture?",
      answer:
        "Most religions practiced in Kenya, including Christianity, Islam, and Hinduism, support organ donation as an act of charity and saving lives. Many religious leaders across Kenya encourage donation. You can consult with your religious leader for specific guidance, and you can specify your preferences during registration.",
    },
    {
      question: "Which organs and tissues can be donated?",
      answer:
        "Organs that can be donated include kidneys, liver, heart, lungs, pancreas, and intestines. Tissues include corneas, skin, bone, heart valves, and tendons. You can choose to donate all or specify which organs you wish to donate during registration.",
    },
    {
      question: "Will donation affect my medical treatment?",
      answer:
        "Absolutely not. Your medical care is always the top priority. Doctors treating you are completely separate from the transplant team. Being a registered donor does not affect the quality or type of medical care you receive at any Kenyan hospital.",
    },
    {
      question: "Can I have an open casket funeral after donation?",
      answer:
        "Yes. Organ and tissue donation is performed with the utmost care and respect. The donation process does not disfigure the body and does not interfere with funeral arrangements, including open-casket ceremonies if desired by the family.",
    },
    {
      question: "How much does it cost to register as a donor?",
      answer:
        "Registration is completely free. There are no costs to you or your family for the donation process itself. All medical expenses related to organ recovery are covered by the transplant system, not by the donor's family.",
    },
    {
      question: "Can I change my mind after registering?",
      answer:
        "Yes, you can update your donor registration at any time. You can change which organs you wish to donate or remove yourself from the registry entirely by contacting the Ministry of Health donor registry office.",
    },
    {
      question: "Where are transplants performed in Kenya?",
      answer:
        "Transplants are performed at designated transplant centers across Kenya, including Kenyatta National Hospital, Aga Khan University Hospital, and other accredited facilities. The Ministry of Health regulates all transplant centers to ensure safety and quality standards.",
    },
  ];

  const stats = [
    { icon: "💚", number: "8", label: "Lives Saved Per Donor" },
    { icon: "⏰", number: "5,000+", label: "Kenyans Waiting for Organs" },
    { icon: "🏥", number: "75+", label: "Lives Improved Through Tissue" },
    { icon: "🇰🇪", number: "20+", label: "Transplant Centers in Kenya" },
  ];

  const infoCards = [
    {
      icon: "❤️",
      title: "Save Lives",
      content:
        "Kidney failure, heart disease, and liver failure affect thousands of Kenyans yearly. Your organs can give someone a second chance at life, allowing them to return to their families and communities.",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Support Families",
      content:
        "Behind every patient is a family hoping for a miracle. Your donation can reunite parents with children, siblings with each other, and bring joy back to Kenyan homes.",
    },
    {
      icon: "🌍",
      title: "Build Community",
      content:
        "Join a growing movement of compassionate Kenyans creating a culture of giving. Together, we can build a healthier, more caring nation for future generations.",
    },
    {
      icon: "⚖️",
      title: "Safe & Ethical",
      content:
        "All organ donations in Kenya follow strict medical protocols and legal frameworks. The process respects your wishes, religious beliefs, and cultural values at every step.",
    },
    {
      icon: "🆓",
      title: "No Cost to You",
      content:
        "Registration is completely free. There are no costs to you or your family for organ donation. All medical expenses are covered by the transplant system.",
    },
    {
      icon: "✨",
      title: "Leave a Legacy",
      content:
        "Create a lasting impact that transcends your lifetime. Your generosity will be remembered by the families and communities you help for generations to come.",
    },
  ];

  const timelineSteps = [
    {
      number: "1",
      title: "Register Online or In-Person",
      content:
        "Complete the registration form on this website or visit your nearest Kenya Ministry of Health office, public hospital, or participating healthcare facility. Bring your National ID or Passport.",
    },
    {
      number: "2",
      title: "Choose Your Preferences",
      content:
        "Select which organs and tissues you wish to donate. You can specify all organs or select specific ones based on your personal, religious, or cultural preferences.",
    },
    {
      number: "3",
      title: "Inform Your Family",
      content:
        "Share your decision with your family members and loved ones. Their understanding and support are crucial to ensuring your wishes are honored.",
    },
    {
      number: "4",
      title: "Receive Confirmation",
      content:
        "You'll receive a donor card and certificate from the Ministry of Health. Your registration will be securely stored in the national donor registry.",
    },
    {
      number: "5",
      title: "Live Your Life",
      content:
        "Continue living normally. Being a registered donor doesn't affect your medical care. If the time comes, your generous gift will save lives across Kenya.",
    },
  ];

  const handleRegisterClick = () => {
    alert(
      "Registration portal coming soon - You will be redirected to the official Ministry of Health registration system",
    );
  };

  const handleLearnMoreClick = () => {
    alert("Information resources will be available here");
  };

  return (
    <div className="font-sans text-gray-900 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-gradient-to-br from-[#006838] via-black to-[#CE1126] text-white py-5 shadow-2xl">
        <nav className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4 text-xl font-bold">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
              🫀
            </div>
            <span>Kenya Organ Donation</span>
          </div>
          <ul className="hidden md:flex gap-10 list-none">
            {["Home", "Why Donate", "Process", "FAQ", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="text-white no-underline font-medium relative transition-all duration-300 hover:text-white after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#CE1126] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative mt-20 bg-gradient-to-br from-[#006838]/95 to-black/85 text-white py-24 px-4 sm:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(206,17,38,0.2)_0%,transparent_50%)] animate-pulse"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up text-shadow-lg leading-tight">
            Save <span className="text-[#CE1126] drop-shadow-glow">Lives</span>{" "}
            in Kenya Today
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-3xl animate-fade-in-up animation-delay-200">
            Join thousands of Kenyans who have registered as organ donors. One
            person can save up to 8 lives and heal over 75 others through tissue
            donation.
          </p>
          <div className="flex flex-wrap gap-6 animate-fade-in-up animation-delay-400">
            <button
              onClick={handleRegisterClick}
              className="bg-gradient-to-br from-[#CE1126] to-[#a00e1e] text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:-translate-y-1 shadow-2xl hover:shadow-3xl hover:shadow-[#CE1126]/40"
            >
              Register Now
            </button>
            <button
              onClick={handleLearnMoreClick}
              className="bg-white text-[#006838] border-2 border-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:bg-transparent hover:text-white"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4 sm:px-8 -mt-16 mb-20 relative z-20">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-10 rounded-2xl shadow-xl text-center transition-all duration-400 hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#006838]/20 border-t-4 border-t-[#006838] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#006838] to-[#CE1126] opacity-0 group-hover:opacity-5 transition-opacity duration-400"></div>
            <div className="text-5xl mb-4 relative z-10">{stat.icon}</div>
            <div className="text-5xl font-bold bg-gradient-to-br from-[#006838] to-[#CE1126] bg-clip-text text-transparent mb-2 relative z-10">
              {stat.number}
            </div>
            <div className="text-gray-600 text-lg font-medium relative z-10">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Ministry Badge */}
      <div className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-4xl mx-auto my-16 border-4 border-[#006838]">
        <h3 className="text-2xl font-bold text-[#006838] mb-4">
          🏛️ Supported by the Ministry of Health Kenya
        </h3>
        <p className="text-gray-600 text-lg">
          This initiative is supported by the Kenya Ministry of Health and
          regulated under the Human Tissue Act to ensure ethical, safe, and
          transparent organ donation and transplantation across Kenya.
        </p>
      </div>

      {/* Why Donate Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-8 my-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#006838] mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-[#006838] after:to-[#CE1126] after:rounded">
            Why Your Decision Matters
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-8">
            Every day, Kenyans lose their lives waiting for organ transplants.
            Your choice to become a donor can change this.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 rounded-2xl transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#006838]/15 border-l-4 border-l-[#006838] hover:border-l-[#CE1126] relative overflow-hidden group"
            >
              <div className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(206,17,38,0.1)_0%,transparent_70%)] transition-all duration-600 scale-0 group-hover:scale-100"></div>
              <div className="text-5xl mb-6">{card.icon}</div>
              <h3 className="text-2xl font-bold text-[#006838] mb-4 relative z-10">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                {card.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <div className="bg-gradient-to-br from-[#006838] to-[#004d29] py-20 my-20 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201200%20600%22%3E%3Cpath%20d=%22M0,300%20Q300,200%20600,300%20T1200,300%20L1200,600%20L0,600%20Z%22%20fill=%22rgba(206,17,38,0.1)%22/%3E%3C/svg%3E')] bg-no-repeat bg-bottom bg-cover"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-2xl italic text-white mb-6 text-center leading-relaxed">
            "I received a kidney transplant at Kenyatta National Hospital in
            2023. Thanks to a generous Kenyan donor, I'm now back working and
            taking care of my three children. My family is whole again. Asante
            sana to all donors."
          </p>
          <p className="font-bold text-[#CE1126] text-center text-xl">
            — James M., Nairobi, Transplant Recipient
          </p>
        </div>
      </div>

      {/* Process Section */}
      <section id="process" className="max-w-7xl mx-auto px-4 sm:px-8 my-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#006838] mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-[#006838] after:to-[#CE1126] after:rounded">
            How to Register
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-8">
            The process is simple, free, and takes less than 5 minutes
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#006838] to-[#CE1126] -translate-x-1/2"></div>

          {/* Timeline Items */}
          {timelineSteps.map((step, index) => (
            <div
              key={index}
              className={`flex mb-12 relative ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
            >
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-[#006838] to-[#CE1126] rounded-full items-center justify-center text-white text-2xl font-bold shadow-lg">
                {step.number}
              </div>
              <div
                className={`lg:w-[45%] bg-white p-8 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#006838]/20 ${index % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"}`}
              >
                <h3 className="text-2xl font-bold text-[#006838] mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{step.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-8 my-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#006838] mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-3 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-[#006838] after:to-[#CE1126] after:rounded">
            Common Questions
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-2xl shadow-lg cursor-pointer transition-all duration-300 hover:shadow-xl hover:translate-x-2 border-l-4 ${activeFAQ === index ? "border-l-[#CE1126]" : "border-l-[#006838]"}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-[#006838]">
                  {faq.question}
                </h3>
                <span className="text-3xl text-[#CE1126] transition-transform duration-300">
                  {activeFAQ === index ? "−" : "+"}
                </span>
              </div>
              {activeFAQ === index && (
                <p className="mt-6 text-gray-600 leading-relaxed animate-fade-in">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-gradient-to-br from-gray-900 to-black text-white pt-16 pb-8 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
          <div>
            <h4 className="text-[#CE1126] text-xl font-bold mb-4">
              Kenya Organ Donation Registry
            </h4>
            <p className="text-gray-300">
              A national initiative by the Ministry of Health Kenya to create a
              culture of organ donation and save lives across the country.
            </p>
          </div>

          <div>
            <h4 className="text-[#CE1126] text-xl font-bold mb-4">
              Contact Information
            </h4>
            <a
              href="tel:+254203000000"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              📞 +254 20 300 0000
            </a>
            <a
              href="mailto:organdonation@health.go.ke"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              ✉️ organdonation@health.go.ke
            </a>
            <p className="text-gray-300">
              📍 Ministry of Health, Afya House, Cathedral Road, Nairobi
            </p>
          </div>

          <div>
            <h4 className="text-[#CE1126] text-xl font-bold mb-4">
              Quick Links
            </h4>
            <a
              href="#home"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              Why Donate
            </a>
            <a
              href="#process"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              Registration Process
            </a>
            <a
              href="#faq"
              className="text-gray-300 block mb-2 hover:text-[#CE1126] transition-colors"
            >
              FAQ
            </a>
          </div>

          <div>
            <h4 className="text-[#CE1126] text-xl font-bold mb-4">
              Emergency Contacts
            </h4>
            <p className="text-gray-300 mb-2">
              🏥 Kenyatta National Hospital: 020 272 6300
            </p>
            <p className="text-gray-300 mb-2">
              🚑 Emergency Services: 112 or 999
            </p>
            <p className="text-gray-300">📱 MOH Hotline: 719</p>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-gray-800 text-gray-400">
          <p>
            © 2024 Kenya Ministry of Health - Organ Donation Registry. All
            rights reserved.
          </p>
          <p className="mt-2">
            This is a government-approved initiative. Beware of fraudulent
            websites asking for payment.
          </p>
        </div>
      </footer>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: backwards;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: backwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease;
        }

        .text-shadow-lg {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 20px rgba(206, 17, 38, 0.5));
        }

        @media (max-width: 768px) {
          .lg\\:flex-row,
          .lg\\:flex-row-reverse {
            flex-direction: column;
            padding-left: 0;
          }

          .lg\\:w-\\[45\\%\\] {
            width: 100%;
          }

          .lg\\:mr-auto,
          .lg\\:ml-auto {
            margin: 0;
          }

          .hidden.lg\\:flex {
            position: relative;
            left: 0;
            transform: none;
            margin-bottom: 1rem;
          }

          .hidden.lg\\:block {
            left: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
