import { useState } from "react"
import { createPortal } from "react-dom"
// import Cart
import { useNavigate } from "react-router-dom"
export default function Portal({setClose,close}){
    const navigate = useNavigate()
    function handleCart(){
        navigate('/Cart')
    }
    function closePortal(){
        setClose(false)
    }
    return createPortal(
        <div className="Portal">
            <div className="portal-child">
                <h1>Item Added To cart</h1>
                <div className="portal-button">
                    <button onClick={closePortal}>Continue Buying</button>
                    <button onClick={handleCart}>Continue To Cart</button>
                </div>
            </div>
        </div>,document.getElementById('root2')
    )
}