import axios from "axios";
import type { Post } from "../types/PostInterface";

export class PostsApi {
    async getPosts(): Promise<Post[]> {
        try {
            const response = await axios.get<Post[]>(
                'https://jsonplaceholder.typicode.com/posts'
            )
            return response.data
        } catch (err) {
            console.log(err)
            return []
        }
    }
}