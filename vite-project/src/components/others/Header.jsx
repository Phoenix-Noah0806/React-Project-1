import React from 'react'

const Header = () => {
  return (
    <div className=" flex items-end justify-between">
      <h1 className=" text-2xl font-medium text-white">Hello <br/> <span className=" text-3xl font-semibold ">Aayushmaan👋</span></h1>
      <button className="bg-red-600 rounded-sm text-lg text-white px-4 py-3 ml-8">Log Out</button>
    </div>
  )
}

export default Header
