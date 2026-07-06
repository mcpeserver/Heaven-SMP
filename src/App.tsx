import { useState, useEffect } from "react";
import DeveloperBar from "./components/DeveloperBar";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServerInfoSection from "./components/ServerInfoSection";
import RulesSection from "./components/RulesSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import { siteConfig } from "./config/site";
import { DevConfig } from "./types";

const defaultDevConfig: DevConfig = {
  name: siteConfig.developer.name,
  contact: {
    phone: siteConfig.developer.phone,
    whatsapp: siteConfig.developer.phone,
  },
  community: {
    name: "Ran Dev Community",
    website: "https://community.randev.com",
    discord: "https://discord.gg/9KUN2byKRM",
  },
  website: {
    portfolio: siteConfig.developer.otherWebsitesLink,
  },
};

export default function App() {
  const [toastMessage, setToastMessage] = useState("");
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [devData, setDevData] = useState<DevConfig>(defaultDevConfig);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/mcpeserver/MyAPI/main/config.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch dev config");
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.name) {
          setDevData({
            name: data.name || defaultDevConfig.name,
            contact: {
              phone: data.contact?.phone || defaultDevConfig.contact.phone,
              whatsapp: data.contact?.whatsapp || defaultDevConfig.contact.whatsapp,
            },
            community: {
              name: data.community?.name || defaultDevConfig.community.name,
              website: data.community?.website || defaultDevConfig.community.website,
              discord: data.community?.discord || defaultDevConfig.community.discord,
            },
            website: {
              portfolio: data.website?.portfolio || defaultDevConfig.website.portfolio,
            },
          });
        }
      })
      .catch((err) => {
        console.error("Error loading dev config, using static fallback:", err);
      });
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    // Auto close toast after 3 seconds
    const timer = setTimeout(() => {
      setIsToastVisible(false);
    }, 3000);
    return () => clearTimeout(timer);
  };

  const handleCopyIp = () => {
    showToast("IP Server 'heavensmp.my.id' berhasil disalin!");
  };

  const handleCopyPort = () => {
    showToast("Port Server '19132' berhasil disalin!");
  };

  return (
    <div id="heaven-smp-app" className="relative min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
      {/* Top Banner & Sticky Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 w-full flex flex-col">
        <DeveloperBar devData={devData} />
        <Header onCopyIp={handleCopyIp} />
      </div>

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection onCopyIp={handleCopyIp} />
        
        <ServerInfoSection 
          onCopyIp={handleCopyIp} 
          onCopyPort={handleCopyPort} 
        />
        
        <RulesSection />
        
        <CTASection onCopyIp={handleCopyIp} />
      </main>

      {/* Footer Area */}
      <Footer devData={devData} />

      {/* Toast Notification Container */}
      <Toast 
        message={toastMessage} 
        isVisible={isToastVisible} 
        onClose={() => setIsToastVisible(false)} 
      />
    </div>
  );
}

