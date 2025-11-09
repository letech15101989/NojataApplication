import React from 'react'
import Profile from '../../Profile/Profile'
import { Routes, Route } from 'react-router-dom'
import BookList from '../BookList/BookList'
import Book from '../Book/Book'
import Company from '../Company/Company'
import CompanyView from '../Company/CompanyView'

import Employee from '../Employee/Employee'

import Review from '../AddReview/Review';
import ReviewForm from '../AddReview/ReviewFrom'
import EditEmployee from '../AddReview/ReviewFrom'
import AddEmployee from '../AddReview/ReviewFrom'
import EmployeeScheduler from '../Employee/EmplyeeScheduler'
import ResourceScheduler from '../Employee/ResourceScheduler'
import EmployeeCalendar from '../Employee/EmployeeCalendar'
import Aktivity from '../Aktivity/AktivityView'
import ShiftPlan from '../Shiftplan/ShiftPlan'
import HolidayTracker from '../Holiday/HolidayTracker'

import Calendar from '../Calendar/Calendar'

import SchedulerEmp from '../Calendar/EmpScheduler'
import SchedulerWrapper from '../Calendar/SchedulerWrapper'

import Service from '../../AddService/AddService'
import NewApp from '../Calendar/NewApp'

import StartScheduler from '../Scheduler/StartScheduler'


import Test from '../Calendar/Test'

const UserDashboard = () => {
    return (
        <Routes>
            <Route path="company" element={<CompanyView />} />
            <Route path="company/add" element={<Company />} />
             <Route path="empcalendar" element={<EmployeeCalendar />} />
              <Route path="calendar" element={<SchedulerEmp />} />
            <Route path="company/edit" element={<Calendar />} />
            <Route path="employee" element={<Employee />} />
            <Route path="startscheduler" element={<StartScheduler />} />

            <Route path="wrapper" element={<SchedulerWrapper/>} />

            <Route path="shiftplan" element={<ShiftPlan />} />
            <Route path="aktivity" element={<Aktivity />} />
            <Route path="holidaylist" element={<HolidayTracker />} />
             <Route path="service" element={<Service />} />
              <Route path="test" element={<Test />} />
            <Route path="employee/Add" element={<AddEmployee />} />
            <Route path="employee/edit" element={<EditEmployee />} />
             <Route path="NewApp" element={<NewApp />} />
           //<Route path="book/:id" element={<Book />} />
            //<Route path="booking" element={<BookList />} />-->
            <Route path="review" element={<ResourceScheduler />} />
            <Route path="review/:id" element={<ReviewForm />} />
        </Routes>
    )
}

export default UserDashboard
