import React from "react"
import CommentsList from "../Comments/CommentsList"
const VideoApplication=()=>{
    return(
        <div>
            <video src="https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/static-website/big_buck_bunny_crujfx.mp4" controls width="100%"/>
            <h2> React Tutorial</h2>
            <div>
                <CommentsList/>
            </div>
        </div>
    )
}
export default VideoApplication
