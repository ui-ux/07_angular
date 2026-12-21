import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Post } from '../../../000_models/post';
import { CreatePostService } from '../../services/02_00_create-post/create-post-service';

@Component({
  selector: 'app-create-post',
  templateUrl: './create-post-component.html',
  imports: [FormsModule],
})
export class CreatePostComponent {
  userId = 1;
  title = '';
  body = '';
  createdPost: Post | null = null;
  error = '';
  creating = false;

  constructor(private createPostService: CreatePostService) {}

  createPost(): void {
    if (
      !Number.isInteger(this.userId) ||
      this.userId < 1 ||
      !this.title.trim() ||
      !this.body.trim()
    ) {
      this.error = 'Enter a positive user ID, a title, and a body.';
      return;
    }

    this.error = '';
    this.createdPost = null;
    this.creating = true;

    this.createPostService
      .createPost({
        userId: this.userId,
        title: this.title.trim(),
        body: this.body.trim(),
      })
      .subscribe({
        next: (post) => {
          this.createdPost = post;
          this.creating = false;
        },
        error: () => {
          this.error = 'Failed to create the post.';
          this.creating = false;
        },
      });
  }
}
