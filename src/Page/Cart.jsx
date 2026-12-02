import { useContext, useEffect } from "react"
import { useState } from "react"
import { context } from "../App"
import Nav from "../Componet/Nav"
import Portal2 from "../Componet/Portal2"
export default function Cart(){
    const {store,setStore} = useContext(context)
    const [total,setTotal] = useState()   
    const [close2,setClose2] = useState(false)
    // const [store2,setStore2] = useState("")
    const [store2,setStore2] = useState("")
    function remove(){
        // alert('Valentino')
        if(store.length > 0 && store2 !== ""){
            // alert("alvan")
           const item = store.filter(function(res){
                return(
                    store2.id !== res.id 
                )
            })
            console.log(item)
            console.log('store ksliduA',store2)
            setStore(item)
            setClose2(false)
            // controll()
        }else{
            // localStorage.removeItem('storing')
            // setShow([])
            alert('Empty Store')
            // controll()
        }
    }

    function add(){
        let sum = 0
        if(store.length > 0){
            store.map(function(res){
                sum += res.price
            })
        // console.log(sum)
            setTotal(sum)

        }
        else{
            setTotal(0)
        }
    }
    function opening(e){
        setClose2(true)
        setStore2(e)
        console.log(e)
    }
    useEffect(function(){
        add()
    },[store])
    // useEffect(function(){
    //     controll()
    // },[])
    // useEffect(function(){
    //     controll()
    // },[store])
    return(
        <div>
            <Nav></Nav>
        <div className="cart">
            <div className="product-container">
                {store.map(function(res){
                    return(
                        <div className="product-card" key={res.id}>
                            <div className="latest-version">
                                <h1>{res.typeversion}</h1>
                            </div>
                            <div className="product-image">
                                <img src={res.image} alt="" />
                            </div>
                            <div className="product-text">
                                <h1>{res.name}</h1>
                                <p>Price: ${res.price}</p>
                                {/* <a onClick={handleInfo}>View Details</a> */}
                                <button onClick={function(){opening(res)}}>Remove</button>
                            </div>
                        </div>
                    )
                })}
            </div>
            <p>Total:{total}</p>
            {close2 === true ? 
                <Portal2 setClose2={setClose2} close2={close2} remove={remove}></Portal2>
            :""}
          </div>
          </div>
    )
}