import { Component, OnInit } from '@angular/core';
import { PostService, PostType } from '../post-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post.html',
  styleUrls: ['./post.css'] 
})
export class PostComponent implements OnInit {
  posts: PostType[] = [];
  post: PostType = { id: 0, title: '', body: '' }; 
  constructor(private postServices: PostService) {}

  ngOnInit(): void {
    this.postServices.getPosts().subscribe((data) => {
      this.posts = data;
      console.log(this.posts);
    });
  }

  createPost() {
    this.postServices.addPost(this.post).subscribe((newPost) => {
      this.posts.push(newPost);
      this.post = { id: 0, title: '', body: '' }; // reset form
    });
  }

  updatePost() {
    this.postServices.updatePost(this.post.id,this.post).subscribe((updatedPost) => {
      const index = this.posts.findIndex(p => p.id === updatedPost.id);
      if (index > -1) this.posts[index] = updatedPost;
    });
  }

  deletePost() {
    this.postServices.deletePost(this.post.id).subscribe(() => {
      this.posts = this.posts.filter(p => p.id !== this.post.id);
    });
  }
}
