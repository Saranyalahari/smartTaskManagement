import { Injectable, inject } from '@angular/core';

import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  docData,
  updateDoc,
  deleteDoc,
  query,
  where
} from '@angular/fire/firestore';

import { Auth } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { Task } from '../../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private firestore = inject(Firestore);
  private auth = inject(Auth);

  // Get current user's task collection
  private getTaskCollection() {
    const uid = this.auth.currentUser?.uid;

    if (!uid) {
      throw new Error('User is not logged in');
    }

    return collection(
      this.firestore,
      `users/${uid}/tasks`
    );
  }

  // Add task
  addTask(task: Task) {
    const taskData = {
      ...task,
      createdAt: new Date(),
      completedAt:
        task.status === 'Completed' ? new Date() : null
    };

    return addDoc(this.getTaskCollection(), taskData);
  }

  // Get all tasks
  getTasks(): Observable<Task[]> {
    return collectionData(
      this.getTaskCollection(),
      { idField: 'id' }
    ) as Observable<Task[]>;
  }

  // Get one task
  getTaskById(id: string): Observable<Task> {
    const taskRef = doc(
      this.firestore,
      `${this.getTaskCollectionPath()}/${id}`
    );

    return docData(taskRef, { idField: 'id' }) as Observable<Task>;
  }

  // Update task
  updateTask(id: string, changes: Partial<Task>) {
    const taskRef = doc(
      this.firestore,
      `${this.getTaskCollectionPath()}/${id}`
    );

    return updateDoc(taskRef, changes);
  }

  // Delete task
  deleteTask(id: string) {
    const taskRef = doc(
      this.firestore,
      `${this.getTaskCollectionPath()}/${id}`
    );

    return deleteDoc(taskRef);
  }

  // Update status
  updateStatus(
    id: string,
    status: Task['status']
  ) {
    const changes: Partial<Task> = { status };

    if (status === 'Completed') {
      changes.completedAt = new Date();
    } else {
      changes.completedAt = null;
    }

    return this.updateTask(id, changes);
  }

  // Mark as completed
  markAsCompleted(id: string) {
    return this.updateStatus(id, 'Completed');
  }

  private getTaskCollectionPath(): string {
    const uid = this.auth.currentUser?.uid;

    if (!uid) {
      throw new Error('User is not logged in');
    }

    return `users/${uid}/tasks`;
  }

}

