package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity(name = "comments")
public class Comment {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String content;

   @ManyToOne(fetch = FetchType.EAGER)
@JoinColumn(name = "user_id")
@JsonIgnoreProperties({"password"})
    private User user;

    @ManyToMany
    private List<User> likedBy = new ArrayList<>();

    private LocalDateTime createdAt;

    @ManyToOne
@JoinColumn(name = "post_id")
@JsonIgnoreProperties({"comments", "likedBy"}) 
private Post post;

}
