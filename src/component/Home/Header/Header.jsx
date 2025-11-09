import React from 'react';
import NavBar from '../../Shared/Navbar/Navbar';
import './Header.css'
import Hero from '../Hero/Hero';
import BiReport from '../BiReport/BIReport';

const Header = () => {
    return (
        <section className="header">
            <NavBar/>
            <BiReport/>
        </section>
    );
};

export default Header;