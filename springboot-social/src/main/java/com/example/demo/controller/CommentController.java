package com.example.demo.controller;

import com.example.demo.entity.Comment;
import com.example.demo.entity.User;
import com.example.demo.services.CommentServices;
import com.example.demo.services.ServiceInt;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/comments")
public class CommentController {
    @Autowired
    private CommentServices commentServices;
    @Autowired
    private ServiceInt userService;

    @PostMapping("post/{postId}")
    public Comment createComment(@RequestBody Comment comment, @RequestHeader("Authorization") String jwt, @PathVariable("postId") Long postId) throws Exception {
        User user = userService.getUserFromToken(jwt);
        return commentServices.createComment(comment, postId, user.getId());
    }

    
}
