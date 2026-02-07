/* eslint-disable react-hooks/immutability */
import React,{useState} from "react"
import Comment from "./Comment"

// Initial list of comments
const list=[
    {
        name:"Vasundhara Adla",
        comment:"This is a great vedio"
    },
    {
        name:"Sanjana Sanne",
        comment:"Informative vedio"
    },
    {
        name:"Geetheka Mylarishetty",
        comment:"Concept explained in a clear way"
    },
    {
        name:"Ankitha Jammishetty",
        comment:"Clear & concise explanation"
    },
    {
        name:"Yahashwini Janwada",
        comment:"Practical examples provided"
    }
]

// CommentsList component to display the list of comments and provide functionality to add, search, update and delete comments
const CommentsList=()=>{

    const [commentsList,setCommentsList]=useState(list)
    const [searchInput,setSearchInput]=useState("")
    const [nameInput,setNameInput]=useState("")
    const [commentInput,setCommentInput]=useState("")
    const [updateCommentInput,setUpdateCommentInput]=useState("")

    // Function to display the list of comments based on the search input
    function displayCommentsList(){
        return searchComment(searchInput)
    }

    // Function to add a new comment to the list
    function addComment(event) {
        event.preventDefault()
        const newComment={name:nameInput,comment:commentInput}
        if(nameInput==="" && commentInput===""){
            alert("Please enter the name and comment")
        }else {
            const searchList=searchCommentItem(newComment.name)
            if(searchList==null || searchList.length>0){
                setCommentsList([...commentsList])
                alert(`Comment already exits with person name ${nameInput}`)
            }
            else {
                setCommentsList([...commentsList,newComment])
            }
        }
        setNameInput("")
        setCommentInput("")
    }

    // Function to search for a comment based on the name
    function searchCommentItem(searchValue) {
        return commentsList.filter(each=>each.name.toLowerCase()==searchValue.toLowerCase())

    }

    // Function to search for comments based on the search input
    function searchComment(searchValue) {
        return commentsList.filter(each=>each.name.toLowerCase().includes(searchValue.toLowerCase()))
    }

    // Function to update a comment based on the index
    function updateComment(index){
        event.preventDefault()
        const updatedComment = { name: commentsList[index].name, comment: updateCommentInput }
        const updatedList = [...commentsList]
        updatedList[index] = updatedComment
        setCommentsList([...updatedList])
        setUpdateCommentInput("")
    }

    // Function to delete a comment from the list
    function deleteComment(commentItem){
        if(commentsList.includes(commentItem))
            setCommentsList(commentsList.filter(each=>each!=commentItem))
        else
            setCommentsList(commentsList)
    }

    // Functions to handle the change in input fields for search
    function onChangeSetSearchInput(event){
        event.preventDefault()
        setSearchInput(event.target.value)
    }

    // Functions to handle the change in input fields for name
    function onChangeSetNameInput(event){
        event.preventDefault()
        setNameInput(event.target.value)
    }

    // Functions to handle the change in input fields for comment
    function onChangeSetCommentInput(event){
        event.preventDefault()
        setCommentInput(event.target.value)
    }

    // Functions to handle the change in input fields for update comment
    function onChangeSetUpdateCommentInput(event){
        event.preventDefault()
        setUpdateCommentInput(event.target.value)
    }


    return(
        <div>
            <h2>Comments</h2>
            <input 
                type="text" 
                placeholder="search for comment" 
                value={searchInput} 
                onChange={onChangeSetSearchInput}
            />
            <br/>
            <form onSubmit={(event)=>addComment(event)}>
                Name:
                <input 
                    type="text" 
                    placeholder="Enter the name" 
                    value={nameInput} 
                    onChange={onChangeSetNameInput}
                />

                Comment:
                <input type="text" 
                    placeholder="Enter the comment" 
                    value={commentInput} 
                    onChange={onChangeSetCommentInput}
                />
                
                <button type="submit">Add Comment</button>
            </form>

            <div className="comments-list">
                {displayCommentsList().map((comment,index)=>{
                    return (
                        <div key={index} className="comment-entry">
                            <Comment commentItem={comment}/>
                            <button onClick={()=>deleteComment(comment)}>Delete</button>
                            <form onSubmit={(event)=>updateComment(index,event)}>
                                <input 
                                    type="text" 
                                    placeholder="Update comment" 
                                    value={updateCommentInput} 
                                    onChange={onChangeSetUpdateCommentInput}
                                />
                                <button type="submit">Update Comment</button>
                            </form>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default CommentsList