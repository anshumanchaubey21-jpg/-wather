import React, { useEffect, useState } from 'react'
import Header from './Header'
import SearchBar from './SearchBar'
import WeatherCard from './WeatherCard'
import WeatherDetails from './WeatherDetails'
import axios, { Axios }from 'axios'
 

const Wather = () => {
  const [city,setcity]=useState("Delhi")
  const [wather,setwather]=useState("")
  const getwather=async()=>{
    let  res= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9e1bc7a0884fce7cd33a1ecafb10ec48&units=metric`)
    console.log(res.data)
    setwather(res.data)
  } 


useEffect(() => {
  getwather()
}, [city]);

  return (
    <div  className="container py-4" >
<Header/>
<SearchBar setcity={setcity} />
<WeatherCard wather={wather}/>
<WeatherDetails wather={wather}/>
    </div>
  )
}

export default Wather
