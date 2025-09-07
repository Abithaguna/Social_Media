package com.example.demo.services;

import com.example.demo.entity.Post;

import java.util.List;


public interface PostService {
    Post createPost(Post post, Long userId) throws Exception;
    List<Post> findPostsByUserId(Long userId) throws Exception;
    Post findPostById(Long postId) throws Exception;
    List<Post> findAllPosts() throws Exception;
    Post likedPost(Long postId, Long userId) throws Exception;
}
