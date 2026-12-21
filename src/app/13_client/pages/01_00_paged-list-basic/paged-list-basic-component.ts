import { Component, OnInit } from '@angular/core';
import { Post } from '../../../000_models/post';
import { GetPagedPostsService } from '../../services/01_get-paged-posts/get-paged-posts-service';

@Component({
  selector: 'app-paged-list-basic',
  templateUrl: './paged-list-basic-component.html',
})
export class PagedListBasicComponent implements OnInit {
  page = 2;
  pageSize = 5;
  posts: Post[] = [];

  constructor(private getPagedPostsService: GetPagedPostsService) {}

  ngOnInit(): void {
    this.getPagedPostsService.loadPage(this.page, this.pageSize).subscribe({
      next: (posts) => {
        this.posts = posts;
      },
    });
  }
}
