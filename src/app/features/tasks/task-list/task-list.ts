import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Task } from '../../../models/task';


@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  searchQuery = '';
  statusFilter = 'All';

  tasks: Task[] = [
    {
      id: 1,
      title: 'Server analytics service',
      description: 'Set up log aggregation and uptime metrics endpoint',
      category: 'Work',
      priority: 'Medium',
      status: 'To Do',
      dueDate: '2026-12-10',
      createdAt: new Date(),
      completedAt: null,
      estimatedDuration: 0
    }
  ];

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {
      const matchesStatus = this.statusFilter === 'All' || task.status === this.statusFilter;
      const matchesSearch =
        task.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  deleteTask(id: number | undefined ) {
     if (id === undefined) return;
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
