import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  addUser,
  deleteUser,
  loadUsers,
  selectUser,
  updateUser,
} from '../store/actions/user-actions';
import {
  selectAllUsers,
  selectCurrentUser,
} from '../store/selectors/user-selectors';
import { AppState } from '../store/state';
import { User } from '../models/user-model';

function createEmptyUser(): User {
  return {
    id: 0,
    name: '',
    username: '',
    email: '',
    address: {
      street: '',
      suite: '',
      city: '',
      zipcode: '',
      geo: { lat: '', lng: '' },
    },
    phone: '',
    website: '',
    company: { name: '', catchPhrase: '', bs: '' },
  };
}

@Component({
  standalone: false,
  selector: 'app-ngrx-entity',
  templateUrl: './ngrx-entity-component.html',
  styleUrls: ['./ngrx-entity-component.scss'],
})
export class NgrxEntityComponent implements OnInit {
  users$: Observable<User[]> = this.store.select(selectAllUsers);
  selectedUser$: Observable<User | undefined> =
    this.store.select(selectCurrentUser);
  currentUser = createEmptyUser();
  isEditing = false;
  private nextUserId = 1000;

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    this.store.dispatch(loadUsers());
  }

  selectUser(id: number): void {
    this.store.dispatch(selectUser({ id }));
  }

  editUser(user: User): void {
    this.currentUser = { ...user };
    this.isEditing = true;
  }

  deleteUser(id: number): void {
    this.store.dispatch(deleteUser({ id }));
  }

  addUser(): void {
    this.store.dispatch(
      addUser({ user: { ...this.currentUser, id: this.nextUserId++ } }),
    );
    this.clearForm();
  }

  updateUser(): void {
    this.store.dispatch(
      updateUser({
        update: {
          id: this.currentUser.id,
          changes: this.currentUser,
        },
      }),
    );
    this.clearForm();
  }

  clearForm(): void {
    this.currentUser = createEmptyUser();
    this.isEditing = false;
  }
}
