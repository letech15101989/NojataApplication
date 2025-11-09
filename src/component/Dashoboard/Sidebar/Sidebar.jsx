import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingCart, faCommentAlt, faUserPlus, faCog, faFileMedical, faList, faUserCircle} from '@fortawesome/free-solid-svg-icons'
import { faBuffer } from '@fortawesome/free-brands-svg-icons';
import { useAppContext } from '../../../context';

const Sidebar = ({setTitle}) => {
    const { state: { admin } } = useAppContext()

    return (
        <div>
            <div className="sideBrand">
                <div className="sideBrnIcon">
                    <FontAwesomeIcon icon={faBuffer}/>
                    </div>
                <h2>Nojata <span className="navHighlight">Technology</span></h2>
            </div>
            <nav id="sideNavbar">
                <ul>    
                        <li>
                            <NavLink onClick={() => setTitle(' Company')} activeclassname="activePage" exact to="/dashboard/company">
                                <FontAwesomeIcon icon={faUserCircle} className="iconC"/> 
                                Company
                            </NavLink>
                        </li>
                    {admin ? 
                        <>
                            <li>
                                <NavLink onClick={() => setTitle(' Employee')} activeclassname="activePage" to="/dashboard/employee">
                                    <FontAwesomeIcon icon={faList} className="iconC"/> 
                                    Employee
                                </NavLink>
                            </li>
                            <li>
                                <NavLink onClick={() => setTitle(' Service')} activeclassname="activePage" to="/dashboard/addService">
                                    <FontAwesomeIcon icon={faFileMedical} className="iconC"/> 
                                    Add Service
                                </NavLink>
                            </li>
                            <li>
                                <NavLink onClick={() => setTitle('Make Admin')} activeclassname="activePage" to="/dashboard/makeAdmin">
                                    <FontAwesomeIcon icon={faUserPlus} className="iconC"/> 
                                    Make Admin
                                </NavLink>
                            </li>
                            <li>
                                <NavLink onClick={() => setTitle('Manage Services')} activeclassname="activePage" to="/dashboard/manageServices">
                                    <FontAwesomeIcon icon={faCog} className="iconC"/>
                                     Manage Services
                                </NavLink>
                            </li>
                        </>
                        :
                        <>
                         <li>
                                                        <NavLink onClick={() => setTitle(' Employee')} activeclassname="activePage" to="/dashboard/employee">
                                                            <FontAwesomeIcon icon={faList} className="iconC"/>
                                                            Employee
                                                        </NavLink>
                                                    </li>

                            <li>
                                <NavLink onClick={() => setTitle(' Leave Tracker')} activeclassname="activePage" exact to="/dashboard/holidaylist">
                                    <FontAwesomeIcon icon={faShoppingCart} className="iconC"/> 
                                    Holiday List
                                </NavLink>
                            </li>
                            <li>
                                <NavLink onClick={() => setTitle(' Shift Plan')} activeclassname="activePage" to="/dashboard/shiftplan">
                                    <FontAwesomeIcon icon={faList} className="iconC"/> 
                                    Shift Plan
                                </NavLink>
                            </li>
                            <li>
                                <NavLink onClick={() => setTitle(' Role')} activeclassname="activePage" to="/dashboard/role">
                                    <FontAwesomeIcon icon={faCommentAlt} className="iconC"/>
                                     Role
                                </NavLink>
                            </li>

                               <li>
                                                            <NavLink onClick={() => setTitle('Aktivity ')} activeclassname="activePage" to="/dashboard/aktivity">
                                                                <FontAwesomeIcon icon={faCommentAlt} className="iconC"/>
                                                                 Aktivity
                                                            </NavLink>
                                                        </li>
                                <li>
                                                                                            <NavLink onClick={() => setTitle('Add or view User Signed in Location ')} activeclassname="activePage" to="/dashboard/role">
                                                                                                <FontAwesomeIcon icon={faCommentAlt} className="iconC"/>
                                                                                                 User Signed in Location
                                                                                            </NavLink>
                                                                                        </li>


                        </>
                     } 
                </ul>
            </nav>
        </div>
    )
}

export default Sidebar
