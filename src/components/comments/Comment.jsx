import React from "react"
import "./index.css"
const Comment=(props)=>{
    const {commentItem} = props
    const {name,comment}=commentItem
    return(
        <div className="comment-item">
            <b>{name}</b>
            <p>{comment}</p>
        </div>
    )
}
export default Comment