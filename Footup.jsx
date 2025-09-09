import React from 'react'
import { ImFacebook2 } from "react-icons/im";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutubeSquare } from "react-icons/fa";

const Footup = () => {
  return (
    <footer className=" mt-20 bg-white px-6 py-10 ml-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo + Socials */}
        <div>
          <img src="./s1.svg" alt="Salesforce Logo" className="h-20 mb-6" />
          <div className="flex gap-3 text-[30px] text-[#032D60]">
            <ImFacebook2 />
            <FaSquareXTwitter />
            <FaLinkedin />
            <FaInstagramSquare />
            <FaYoutubeSquare />
          </div>
          <p className="text-[15px] font-medium mt-6">Call us at 1800-420-7332</p>
        </div>

        {/* Column 1: New to Salesforce */}
        <div>
          <p className="text-[15px] text-black font-semibold mb-4">New to Salesforce?</p>
          <ul className="text-blue-600 text-[13px] space-y-2">
            <li>Why Salesforce</li>
            <li>What is CRM?</li>
            <li>Explore All Products</li>
            <li>SaaS</li>
            <li>Customer Success</li>
            <li>Product Pricing</li>
          </ul>
        </div>

        {/* Column 2: About Salesforce */}
        <div>
          <p className="text-[15px] text-black font-semibold mb-4">About Salesforce</p>
          <ul className="text-blue-600 text-[13px] space-y-2">
            <li>Our story</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
            <li>Security and Performance</li>
            <li>Salesforce.org</li>
            <li>Best CRM Software</li>
            <li>Sustainability</li>
            <li>Legal</li>
            <li>Give us your Feedback</li>
          </ul>
        </div>

        {/* Column 3: Popular Links */}
        <div>
          <p className="text-[15px] text-black font-semibold mb-4">Popular Links</p>
          <ul className="text-blue-600 text-[13px] space-y-2">
            <li>New Release Features</li>
            <li>Salesforce Mobile App</li>
            <li>Business App Store</li>
            <li>Dreamforce</li>
            <li>CRM Software</li>
            <li>Salesforce Plus</li>
            <li>Salesforce for startups</li>
          </ul>
        </div>
      </div>
    </footer>
        
  )
}

export default Footup