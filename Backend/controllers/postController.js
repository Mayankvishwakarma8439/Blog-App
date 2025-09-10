import Post from "../models/Post.js"

const addPost = async (req,res)=>{
const {title,content, author} =req.body;
try {
    if(!title || !content ){
        return res.status(400).json({
            message:"All fields are must!"
        })
    }
    const post = await Post.create({title,content,author});
    res.status(200).json({
        message: "Blog posted successfully!",post
    })
} catch (error) {
    res.status(500).json({
        message: error.message
    })
}
}
const getPosts= async (req,res)=>{
try {
    const posts = await Post.find();
    if(!posts)return res.json({
        message:"No Blogs Posted Yet.."
    })
    res.status(200).json({
        posts,
        message:"Got Blogs"
    })
} catch (error) {
    res.status(500).json({
        message:"Unexpected Error Occurred"
    })
}
}
export {addPost, getPosts}