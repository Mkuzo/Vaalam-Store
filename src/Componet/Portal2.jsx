import { createPortal } from "react-dom"
export default function Portal2({setClose2,close2,remove}){
    function closePortal(){
        setClose2(false)
    }
    return createPortal(
        <div className="Portal">
            <div className="portal-child">
                <h1>Are You Sure You Want To Remove This Item</h1>
                <div className="portal-button">
                    <button onClick={remove}>Yes</button>
                    <button onClick={closePortal}>Cancel</button>
                </div>
            </div>
        </div>,document.getElementById('root3')
    )
}