import React from 'react';
import './Menus.css';
import { FcAbout, FcBiotech, FcContacts, FcHome, FcPortraitMode, FcReadingEbook, FcVideoProjector } from 'react-icons/fc';
import { Link } from 'react-scroll';



const Menus = ({ toggle }) => {
  return (
    <>
      {toggle ? ( 
        <>
          
          
          
        
          <div className="nav-items">
            <>
              <div className="nav-item">
                <div className="nav-links">
                  <Link to="home" spy={true} smooth={true} offset={-100} duration={100}>
                    <FcHome size={20}/> Home
                  </Link>
                </div>
                <div className="nav-links"> 
                  <Link to='about' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcAbout size={20}/> About
                  </Link>
                </div>


                 <div className="nav-links">
        
                  <Link to='education' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcReadingEbook size={20} /> Education
                  </Link>
                </div>


                 <div className="nav-links">
                  <Link to='techstack' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcBiotech size={20}/> Tech Stack
                  </Link>
                </div>



                 
               <div className="nav-links">
                  <Link to='project' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcVideoProjector size={20}/> Projects
                  </Link>
                </div>


                <div className="nav-links">
                  <Link to='work-experience' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcPortraitMode size={20}/> Training 
                  </Link>
                </div>
               
              
                <div className="nav-links">
                  <Link to='contact' spy={true} smooth={true} offset={-100} duration={100}>
                    <FcContacts size={20} /> Contact
                  </Link>
                </div>
              </div>
            </>
          </div>
        </>
      ) : (
        /* Collapsed Sidebar View */
        <div className="nav-item">
          <div className="nav-links">
            <Link to="home" spy={true} smooth={true} offset={-100} duration={100}>
              <FcHome size={25}/>
            </Link>
          </div>

          <div className="nav-links">
            <Link to='about' spy={true} smooth={true} offset={-100} duration={100}>
              <FcAbout size={25} />
            </Link>
          </div>

          <div className="nav-links">
            
            <Link to='education' spy={true} smooth={true} offset={-100} duration={100}>
              <FcReadingEbook size={25}/>
            </Link>
          </div>


            <div className="nav-links">
            <Link to='techstack' spy={true} smooth={true} offset={-100} duration={100}>
              <FcBiotech size={25}/>
            </Link>
          </div>



             <div className="nav-links">
            <Link to='project' spy={true} smooth={true} offset={-100} duration={100}>
              <FcVideoProjector size={25}/>
            </Link>
          </div>


          <div className="nav-links">
            <Link to='work-experience' spy={true} smooth={true} offset={-100} duration={100}>
              <FcPortraitMode size={25}/>
            </Link>
          </div>
        
          
         
          <div className="nav-links">
            <Link to='contact' spy={true} smooth={true} offset={-100} duration={100}>
              <FcContacts size={25}/>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Menus;