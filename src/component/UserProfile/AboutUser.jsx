import React, { useState } from "react";
import MobileTabs from "./MobileTabs";
import ProfileSidebar from "./ProfileSidebar";

function AboutUser() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <ProfileSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto px-4 py-6">
          {/* Mobile tabs (hidden on desktop) */}
          <div className="lg:hidden mb-4">
            <MobileTabs />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUser;
