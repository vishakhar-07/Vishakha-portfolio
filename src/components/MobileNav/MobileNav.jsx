import React, { useState } from 'react';
import './MobileNav.css';
import { GiHamburgerMenu } from 'react-icons/gi';
import { AiOutlineClose } from 'react-icons/ai';
import { Link } from 'react-scroll';
import { FcAbout, FcBiotech, FcContacts, FcHome, FcPortraitMode, FcReadingEbook, FcVideoProjector } from 'react-icons/fc';

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  // Handle open/close state
  const handleOpen = () => {
    setOpen(!open);
  };

  // Handle menu click (jab kisi link par click ho toh menu close ho jaye)
  const handleMenuClick = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="mobile-nav">
        <div className="mobile-nav-header">
          {open ? (
            <AiOutlineClose size={30} className="mobile-nav-icon" onClick={handleOpen} />
          ) : (
            <GiHamburgerMenu size={30} className="mobile-nav-icon" onClick={handleOpen} />
          )}
          <span className="mobile-nav-title">My Portfolio</span>
        </div>

        {open && (
          <div className="mobile-nav-menu">
            <div className="nav-items">
              <div className="nav-item">
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="home" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcHome /> Home
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}> 
                  <Link to="about" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcAbout /> About
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="work-experience" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcPortraitMode /> Work Experience
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="techstack" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcBiotech /> Tech Stack
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="education" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcReadingEbook /> Education Details
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="project" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcVideoProjector /> Projects
                  </Link>
                </div>
                <div className="nav-links" onClick={handleMenuClick}>
                  <Link to="contact" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcContacts /> Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileNav;