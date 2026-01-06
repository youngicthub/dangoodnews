import React from "react";
import "./services.css";
import { BsCheckAll } from "react-icons/bs";

const Services = () => {
  return (
    <section id='services'>
      <h5>What I Do</h5>
      <h2>My Services</h2>

      <div className='container container__services'>
        {/* Graphic Design */}
        <article className='services'>
          <div className='service__head'>
            <h3>Graphic Design</h3>
          </div>
          <ul className='serviceList'>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Logo Design</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Brand Identity & Visual Branding</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Social Media Graphics</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Flyers, Banners & Marketing Materials</p>
            </li>
          </ul>
        </article>

        {/* Web Development */}
        <article className='services'>
          <div className='service__head'>
            <h3>Web Development</h3>
          </div>
          <ul className='serviceList'>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Responsive Portfolio Websites</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Corporate & Business Websites</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>E-commerce & Online Stores</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Educational & Institutional Websites</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Blog & Content-Driven Websites</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Website Maintenance & Optimization</p>
            </li>
          </ul>
        </article>

        {/* Digital Solutions */}
        <article className='services'>
          <div className='service__head'>
            <h3>Digital Solutions</h3>
          </div>
          <ul className='serviceList'>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Custom Web Applications</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Admin Dashboards & Management Systems</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Online Forms & Automation</p>
            </li>
            <li>
              <BsCheckAll className='serviceList-icon' />
              <p>Digital Marketing & Promotional Solutions</p>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default Services;
