package com.example.demo.services;

import com.example.demo.entity.Post;
import com.example.demo.entity.User;
import com.example.demo.repository.PostRepo;
import com.example.demo.repository.UserRepo;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class PostServiceImp implements PostService{
    @Autowired
    PostRepo postRepo;
    @Autowired
    ServiceInt userService;
    @Autowired
    UserRepo userRepo;

    @Override
    public Post createPost(Post post, Long userId) throws Exception {
        User user = userService.getUserById(userId);
        Post newPost = new Post();
        newPost.setCaption(post.getCaption());
        newPost.setImage(post.getImage());
        newPost.setCreatedAt(LocalDateTime.now());
        newPost.setVideo(post.getVideo());
        newPost.setUser(user);

        postRepo.save(newPost);
        return newPost;
    }

    

    @Override
    public List<Post> findPostsByUserId(Long userId) throws Exception {
        return postRepo.findPostByUserId(userId);
    }

    @Override
    public Post findPostById(Long postId) throws Exception {
        Optional<Post> post = postRepo.findById(postId);
        if(post.isPresent()){
            return post.get();
        }else{
            throw new Exception("Post not found");
        }
    }

    @Override
    public List<Post> findAllPosts() throws Exception {
        return postRepo.findAll();
    }

    

    @Override
    public Post likedPost(Long postId, Long userId) throws Exception {
        Post post = findPostById(postId);
        User user = userService.getUserById(userId);

        if(post.getLikedBy().contains(user)){
            post.getLikedBy().remove(user);
            postRepo.save(post);
        }else{
            post.getLikedBy().add(user);
            postRepo.save(post);
        }
        return post;
    }
}
