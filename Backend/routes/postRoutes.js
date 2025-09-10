import { addPost, getPosts  } from "../controllers/postController.js";
import express from "express"

const router =  express.Router();

router.get('/get-posts',getPosts);
router.post('/add-post',addPost)

export default router