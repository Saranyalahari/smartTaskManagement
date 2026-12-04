import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TaskItem {
  taskId: number;
  title: string;
  description: string;
  category: 'Work' | 'Project' | 'Assignment' | 'Research' | 'Other';
  priority: 'Low' | 'Normal' | 'High';
  status: 'To Do' | 'In Progress' | 'Done';
  dueDate: string;
  createdAt: string;
  completedAt: string | null;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  searchQuery = '';
  statusFilter = 'All';

  tasks: TaskItem[] = [
    {
      taskId: 1,
      title: 'Server analytics service',
      description: 'Set up log aggregation and uptime metrics endpoint',
      category: 'Work',
      priority: 'Normal',
      status: 'To Do',
      dueDate: '2026-12-10',
      createdAt: '2026-12-01',
      completedAt: null
    },
    {
      taskId: 2,
      title: 'Review Data Structure Ch II',
      description: 'Summarize linked lists, stacks, and complexity notes',
      category: 'Research',
      priority: 'Low',
      status: 'In Progress',
      dueDate: '2026-12-06',
      createdAt: '2026-11-28',
      completedAt: null
    },
    {
      taskId: 3,
      title: 'Review Digital System Design Ch I',
      description: 'Complete logic gate truth tables and Karnaugh maps',
      category: 'Other',
      priority: 'High',
      status: 'Done',
      dueDate: '2026-12-02',
      createdAt: '2026-11-25',
      completedAt: '2026-12-02'
    },
    {
      taskId: 4,
      title: 'CRUD Notes Endpoints',
      description: 'Implement REST API routes for creating and editing notes',
      category: 'Project',
      priority: 'High',
      status: 'Done',
      dueDate: '2026-12-03',
      createdAt: '2026-11-26',
      completedAt: '2026-12-03'
    }
  ];

  get filteredTasks(): TaskItem[] {
    return this.tasks.filter(task => {
      const matchesStatus = this.statusFilter === 'All' || task.status === this.statusFilter;
      const matchesSearch =
        task.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.taskId !== id);
  }
}
