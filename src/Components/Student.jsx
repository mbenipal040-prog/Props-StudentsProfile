import React from 'react'
import { CgProfile } from "react-icons/cg";

function Student(props) {
  return (
    <div class="w-48 h-64 border rounded-xl">
        <div class="flex justify-center items-center mt-3">
        <CgProfile  class="h-6 w-6 text-purple-800"/>
        </div>
        <h1 class="text-lg font-bold text-center mt-3">{props.name}</h1>
        <p class="text-purple-800 text-center mb-3">Student</p>
        <hr class="w-40 ml-4"/>
        <div class="ml-2 mt-3">
        <h1>Age:{props.age}</h1>
        <h1>Course: {props.course}</h1>
        <h1>City: {props.city}</h1>
        </div>
        <div class="flex justify-center items-center">
        <button class="bg-purple-700 text-white w-30 h-8  rounded-xl mt-3 ">View Profile</button>
        </div>
    </div>
  )
}

export default Student
