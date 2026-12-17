import React from 'react'
import Student from './Components/Student'

function App() {
  return (
    <div>
      <h1 class="text-4xl font-bold mb-8 text-center mt-8">Student profiles</h1>
      <div class="flex ml-4 justify-center">
        <div class="bg-purple-100 rounded-xl">
        <Student name="Rahul Sharma" age={21} course="React" city="Mohali" />
        </div>
        <div class="ml-6 bg-sky-200 rounded-xl">
         <Student name="Aman Verma" age={22} course="Javascript" city="Chandigarh" />
         </div>
         <div class="ml-6 bg-green-100 rounded-xl">
          <Student name="Simran Kaur" age={20} course="React" city="Sunam" />
          </div>
          </div>
    </div>
  )
}

export default App
