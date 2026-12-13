import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { NgForm } from '@angular/forms';
import { AppState } from '../store/state';
import { Article } from '../models/article-model';
import { addArticle } from '../store/actions/article-actions';
import { selectArticles } from '../store/selectors/article-selectors';

@Component({
  standalone: false,
  selector: 'app-ng-rx-main',
  templateUrl: './ng-rx-main-component.html',
  styleUrl: './ng-rx-main-component.scss',
})
export class NgRxMainComponent {
  articles$: Observable<Article[]> = this.store.select(selectArticles);

  constructor(private store: Store<AppState>) {}

  addArticle(form: NgForm) {
    this.store.dispatch(addArticle({ article: form.value }));
    form.reset();
  }
}
