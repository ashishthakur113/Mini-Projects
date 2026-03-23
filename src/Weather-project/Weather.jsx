import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Weather() {

    const [input , setInput] =useState("");
    const [city , setCity] =useState("Mumbai");
    const [data , setData] =useState(null);
    const [error , setError] =useState(false);
    const [loading , setLoading] =useState(false);
    const apiKey = "d517e7cbfb384de8bf6162605262303";

   
    useEffect(()=>{
      const fetchApi = async()=>{
        try{
            setLoading(true);
            setError(false);
            const res = await axios.get(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
            setData(res.data);
           
        }
        catch(error){
            setData(null);
            setError(true);
            console.log("City not Found Or API Error ",error);
        }finally{
           setLoading(false);
        }
    }
      fetchApi()
    },[city])

    const handleSearch=()=>{
        if(input.trim() != ""){
           setCity(input)
            setInput("");
        }
    }

  return (
    <div className='mt-10 flex flex-col justify-center items-center gap-3'>
        <h1 className='text-4xl font-semibold'>Weather App</h1>
         <div className='flex gap-3'>
            <input type="text"
               placeholder='Enter City Name' 
               value={input} 
               onChange={(e)=>setInput(e.target.value)}
               onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className='border-2 border-black w-72 px-3 py-1 rounded-md' />

            <button className='bg-green-500 text-white font-semibold px-2 rounded-sm' onClick={handleSearch}>Search</button>
         </div>
            {
               loading ? (
             <p className="text-lg font-semibold">Loading Weather Data...</p>
              ): 
              error?(
                <div className='bg-blue-100 p-6 rounded-lg shadow-md w-80 text-center border border-blue-200'>
                     <p className='font-bold text-lg'>City Not Found</p>
                     <p className='font-semibold text-sm'>Please Enter Correct City Name or <br /> check Spelling</p>
                </div>

               ):data ? (
                   <div className='bg-blue-100 p-6 rounded-lg shadow-md w-80 text-center border border-blue-200'>
                    <h2 className='text-2xl font-bold'>{data.location.name}, {data.location.country}</h2>
                    <img 
                        src={data.current.condition.icon} 
                        alt="weather-icon" 
                        className='mx-auto w-20'
                    />
                    <p className='text-4xl font-bold mb-2'>{data.current.temp_c}°C</p>
                    <p className='text-gray-600 capitalize'>{data.current.condition.text}</p>
                    
                    <div className='flex justify-between mt-4 text-sm font-medium text-gray-700'>
                        <span>Humidity: {data.current.humidity}%</span>
                        <span>Wind: {data.current.wind_kph} kph</span>
                    </div>
                </div>
                ):<p className='text-bold'>Loading Weather Data</p>
            }
         </div>

  )
}
