import React from 'react'
import Header from '../others/Header.jsx'
import TaskNumber from '../others/TaskNumber.jsx'
import TaskList from '../../components/TaskList/TaskList.jsx'
const EmployeeDashboard = () => {
  return (
    <div className="bg-[#1C1C1C] h-full w-screen p-10">
      <Header/>
      <TaskNumber/>
      <TaskList/>
    </div>
  )
}

export default EmployeeDashboard
