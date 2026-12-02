import { ScaleLoader } from "react-spinners";
export default function Loader(){
    return(
        <div style={{textAlign:'center',marginTop:'50px'}}>
            {/* <ScaleLoader Loading={true}></ScaleLoader> */}
            <ScaleLoader color="#36d7b7" speedMultiplier={1.05} />
        </div>
    )
}