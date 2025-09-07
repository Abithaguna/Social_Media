package com.example.demo.controller;
import com.example.demo.entity.Post;
import com.example.demo.entity.User;
import com.example.demo.services.PostService;
import com.example.demo.services.UserServices;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@AllArgsConstructor
@RestController
@RequestMapping("/api/posts")
public class PostController {
    @Autowired
    PostService postService;

    @Autowired
    UserServices userServices;

    @PostMapping()
    public ResponseEntity<Post> createPost(@RequestHeader("Authorization") String jwt,@RequestBody Post post) throws Exception {
        User reqUser = userServices.getUserFromToken(jwt);
        post.setUser(reqUser);
        Post createdPost = postService.createPost(post, reqUser.getId());
        return new ResponseEntity<Post>(createdPost, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Post>> findAllPosts() throws Exception {
        List<Post> posts = postService.findAllPosts();
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }
     @GetMapping("/user/{userId}")
    public ResponseEntity<List<Post>> findPostsByUserId(@PathVariable Long userId) throws Exception {
        List<Post> posts = postService.findPostsByUserId(userId);
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }
    
    

}
