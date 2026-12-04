import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  id: number;
  title: string;
  category: string;
  priority: 'Normal' | 'Low' | 'High';
  dueDate: string;
  attachments?: number;
  isFavorite?: boolean;
  status: 'todo' | 'inprogress' | 'done';
}

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kanban.html',
  styleUrl: './kanban.css'
})
export class Kanban {
  // Stores the ID of the card whose three-dot menu is currently open
  activeMenuTaskId: number | null = null;

  tasks: Task[] = [
    { id: 1, title: 'Server analytics service', category: 'Work', priority: 'Normal', dueDate: 'Oct 30', attachments: 1, status: 'todo' },
    { id: 2, title: 'Build A Caching Proxy', category: 'Project', priority: 'Normal', dueDate: 'Dec 29', status: 'todo' },
    { id: 3, title: 'Data Structures Queues and Stacks A...', category: 'Assignment', priority: 'Normal', dueDate: 'Nov 03', attachments: 1, status: 'todo' },
    { id: 4, title: 'Review Data Structure Ch II', category: 'Research', priority: 'Low', dueDate: 'Oct 05', status: 'inprogress' },
    { id: 5, title: 'Review Digital System Design Ch I', category: 'Other', priority: 'High', dueDate: 'Oct 06', attachments: 1, status: 'done' }
  ];

  getTasksByStatus(status: 'todo' | 'inprogress' | 'done') {
    return this.tasks.filter(t => t.status === status);
  }

  // Opens the clicked card's menu, or closes it if already open
  toggleMenu(taskId: number, event: Event) {
    event.stopPropagation(); // Prevents immediate closing by the document click listener
    this.activeMenuTaskId = this.activeMenuTaskId === taskId ? null : taskId;
  }

  // Closes the dropdown when clicking anywhere outside
  @HostListener('document:click')
  closeMenu() {
    this.activeMenuTaskId = null;
  }

  // Menu Actions
  editTask(task: Task) {
    console.log('Editing:', task);
    this.activeMenuTaskId = null;
  }

  markAsDone(task: Task) {
    task.status = 'done';
    this.activeMenuTaskId = null;
  }

  toggleFavorite(task: Task) {
    task.isFavorite = !task.isFavorite;
    this.activeMenuTaskId = null;
  }

  archiveTask(task: Task) {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
    this.activeMenuTaskId = null;
  }

  deleteTask(task: Task) {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
    this.activeMenuTaskId = null;
  }
}
