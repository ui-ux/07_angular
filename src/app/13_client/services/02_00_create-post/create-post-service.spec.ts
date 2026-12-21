import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CreatePostService } from './create-post-service';

describe('CreatePostService', () => {
  let service: CreatePostService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CreatePostService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('creates a post with POST', () => {
    const post = { userId: 1, title: 'New post', body: 'Post body' };
    const createdPost = { id: 101, ...post };

    service.createPost(post).subscribe((result) => expect(result).toEqual(createdPost));

    const request = httpTestingController.expectOne(
      'https://jsonplaceholder.typicode.com/posts',
    );
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(post);
    request.flush(createdPost);
  });
});
