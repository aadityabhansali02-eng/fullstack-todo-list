import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import List from "./components/list.jsx"
import Form from "./components/form.jsx"
import axios from "axios"
function App() {
  const API_URL = "http://localhost:3000"
  const [valuearr, setvaluearr] = useState([
  ])
  useEffect(() => {
    async function todo() {
      const response = await axios.get(API_URL)
      setvaluearr(response.data)

    }
    todo();

  }, [])





  async function onadd(value) {

    const response = await axios.post(API_URL + "/insert", { values: value })
    const received = response.data
    setvaluearr(prev => [...prev, received])
  }
  async function deletes(index) {
    const response = await axios.delete(API_URL + "/delete" + "/" + index)
    if (response.data == "success") {
      setvaluearr(prevarr => {
        return prevarr.filter((value) => {
          return ((value.id) != index);
        })


      })
    }
    else {
      console.log("internal server error")
    }

  }




  return (
    <>

      <div className="container">
        <div className="heading">
          <h1>Todo List</h1>
        </div>
        <Form onadd={onadd} />
        <ul>
          {valuearr.map((value) => (
            <List id={value.id} deletes={deletes} key={value.id} content={value.content} />
          ))}
        </ul>
      </div>



    </>
  )
}

export default App
