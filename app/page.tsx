"use client";

import NavigationBar from "./components/layout/Navbar";
import AboutUs from "./components/sections/about-us";
import Collaborator from "./components/sections/collaborator";
import CompletedProject from "./components/sections/completed-project";
import EventProvider from "./components/sections/event-provider";
import Experience from "./components/sections/experience";
import Prestige from "./components/sections/prestige";
import WhyChooseUs from "./components/sections/why-choose-us";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#121212]">
      <NavigationBar />      
      <AboutUs />
      <Prestige />
      <Collaborator />
      <EventProvider />
      <WhyChooseUs />
      <Experience />
      <CompletedProject />
    </div>
  );
}
