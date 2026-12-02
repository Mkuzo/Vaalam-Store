import logo from '../assets/logo.png'
import image1 from '../assets/image1.jpg'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/image3.jpg'
import image4 from '../assets/image4.jpg'
import image5 from '../assets/image5.jpg'
import image6 from '../assets/image6.jpg'
import Nav from '../Componet/Nav'
import { useState,useEffect } from 'react'
import Loader from '../Componet/Loader'
// import Product from './Product'
import { useNavigate } from 'react-router-dom'
export default function Home(){
    const navigate= useNavigate()
    const [counter,setCounter] = useState(0)
    const [loading,setLoading] = useState(false)
    function IncreaseCounter(){
        setCounter(function(pre){
            return(pre + 1)
        })
        }
        useEffect(function(){
            setInterval(function(){
                IncreaseCounter()
            },3000)
    },[])
    function handleProduct(){
        navigate('/Product')
    }
    if(counter < 5){
            return(
                <div className='loading-container'>
                    <h2 className='loading'>Loading ...........</h2>
                    <Loader></Loader>
                </div>
            )
    }
    else{
        return(
        <div>
            <Nav></Nav>
            <div className="home-container">
                <div className="home-card">
                    <div className="home-image">
                        <img src={logo} alt="" />
                    </div>
                    <div className="home-text">
                        <h1>We sell All Kind Of Product</h1>
                    <p>In This <span>VAALOHAY</span> store we are selling TV's, SmartWatches, Perfumes, Cars and More</p>
                    </div>
                </div>
            </div>
            <div className="read-description">
                <div className="read-container">
                    <div className="read-image">
                        <img src={image1} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>Car</h1>
                    </div>
                    <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Car</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                    
                </div>
                <div className="read-container">
                    <div className="read-image">
                        <img src={image2} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>Car</h1>
                    </div>
                    <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Car</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                </div>
                <div className="read-container">
                    <div className="read-image">
                        <img src={image3} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>Car</h1>
                    </div>
                    <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Car</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                </div>
                <div className="read-container">
                    <div className="read-image">
                        <img src={image4} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>Smart Watch</h1>
                    </div>
                    <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Smart Watch</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                </div>
                <div className="read-container">
                    <div className="read-image">
                        <img src={image5} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>HeadPhones</h1>
                    </div>
                    <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Head Phone</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                </div>
                <div className="read-container">
                    <div className="read-image">
                        <img src={image6} alt="" />
                    </div>
                    <div className="read-text">
                    <h1>Laptop</h1>
                    </div>
                <div className="read-container2">
                        <div className="read-image2">
                            {/* <img src={image3} alt="" /> */} 
                            <h1>Laptop</h1>
                        </div>
                        <div className="read-text2">
                            {/* <h1>Car</h1> */}
                            <button>Read More</button>
                            <button onClick={handleProduct}>Go to Product</button>
                        </div>

                    </div>
                </div>
                {/* <h1>To get More Product Click A Button</h1>
                <button onClick={handleProduct}>Product</button> */}
            </div>
        </div>
    )
    }
}