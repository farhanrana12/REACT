import React, { useState } from "react";
import { Star, Server, Download, Bell, ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = ["Get started", "Shop", "About us", "News", "Contacts", "FAQ"];

  return (
    <header className="bg-black text-white border-t-2 border-blue-500">
      <div className=" mx-auto flex items-center justify-between px-4 md:px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-6">       
                   
           <div className="flex items-center gap-2 font-bold text-lg tracking-wide">
          <span className="text-xl">◆</span>
          NO HESI
        </div> 

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm text-gray-200">
          {navLinks.map((link) => (
            <a key={link} href="/header" className="hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </nav>
</div>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1 text-gray-200">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            Live
          </span>

          <button className="flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-gray-800 transition-colors">
            <Star size={16} />
            Subscriptions
          </button>

          <button className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors">
            <Server size={16} />
            Servers
          </button>

          <button className="flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-gray-800 transition-colors">
            <Download size={16} />
            Download launcher
          </button>

          <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
            <Bell size={18} />
          </button>

          <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full bg-purple-600 hover:bg-purple-500 transition-colors">
            <img
              src="https://i.pravatar.cc/32"
              alt="avatar"
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm font-medium">JohnDoe_911</span>
            <ChevronDown size={14} />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden px-4 pb-4 flex flex-col gap-3 text-sm border-t border-gray-800">
          {navLinks.map((link) => (
            <a key={link} href="#" className="py-1 text-gray-200 hover:text-white">
              {link}
            </a>
          ))}

          <div className="flex flex-wrap gap-4 pt-2">
            <span className="flex items-center gap-1 text-gray-200">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              Live
            </span>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-gray-800">
              <Star size={16} /> Subscriptions
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-gray-800">
              <Server size={16} /> Servers
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-gray-800">
              <Download size={16} /> Download launcher
            </button>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button className="p-2 rounded-full hover:bg-gray-800">
              <Bell size={18} />
            </button>
            <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full bg-purple-600">
              <img
                src="https://i.pravatar.cc/32"
                alt="avatar"
                className="w-6 h-6 rounded-full"
              />
              <span className="font-medium">JohnDoe_911</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
