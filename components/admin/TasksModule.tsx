'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, Edit3, AlertCircle } from 'lucide-react';
import type { CrmClient, CrmProject } from '@/actions/crm';
import { type LeadItem, type TaskItem, type TaskStatus, PRIORITY_BADGE, formatDate } from './types';

interface TasksModuleProps {
  tasks: TaskItem[];
  leads: LeadItem[];
  clients: CrmClient[];
  projects: CrmProject[];
  adminEmail: string;
  isPending: boolean;
  onSaveTask: (task: Partial<TaskItem>) => void;
  onToggleDone: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
  onOpenNewTask: () => void;
  onEditTask: (task: TaskItem) => void;
}

export default function TasksModule({
  tasks,
  leads,
  clients,
  projects,
  adminEmail,
  isPending,
  onToggleDone,
  onDeleteTask,
  onOpenNewTask,
  onEditTask,
}: TasksModuleProps) {
  const [filter, setFilter] = useState<'all' | 'mine' | 'overdue' | 'done'>('all');
  const todayStr = new Date().toISOString().slice(0, 10);

  const filtered = tasks.filter((t) => {
    if (filter === 'mine') return (t.assigned_to || '').toLowerCase() === adminEmail.toLowerCase();
    if (filter === 'overdue') return t.status !== 'done' && t.due_date && t.due_date < todayStr;
    if (filter === 'done') return t.status === 'done';
    return true;
  });

  const getLinkedLabel = (t: TaskItem) => {
    if (t.project_id) return `Project: ${projects.find((p) => p.id === t.project_id)?.title || 'Linked'}`;
    if (t.client_id) return `Client: ${clients.find((c) => c.id === t.client_id)?.full_name || 'Linked'}`;
    if (t.lead_id) return `Lead: ${leads.find((l) => l.id === t.lead_id)?.full_name || 'Linked'}`;
    return null;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[#05080F] border border-white/[0.08] p-1 gap-1">
          {([
            ['all', 'All Tasks'],
            ['mine', 'My Tasks'],
            ['overdue', 'Overdue'],
            ['done', 'Completed'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                filter === key ? 'bg-[#06B6D4]/15 text-[#22D3EE]' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button type="button" onClick={onOpenNewTask} className="btn-primary text-xs py-2 px-4">
          <Plus className="w-3.5 h-3.5" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="card-studio p-0 overflow-hidden divide-y divide-white/[0.06]">
        {filtered.map((task) => {
          const isDone = (task.status as TaskStatus) === 'done';
          const isOverdue = !isDone && Boolean(task.due_date && task.due_date < todayStr);
          const linked = getLinkedLabel(task);
          return (
            <div
              key={task.id}
              className="px-5 py-4 flex items-start justify-between gap-4 hover:bg-white/[0.02]"
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => onToggleDone(task)}
                  aria-label={isDone ? 'Mark incomplete' : 'Mark complete'}
                  className="mt-0.5 text-[#64748B] hover:text-[#10B981] cursor-pointer shrink-0"
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>
                <div className="min-w-0">
                  <p className={`text-sm font-semibold ${isDone ? 'line-through text-[#64748B]' : 'text-white'}`}>
                    {task.title}
                  </p>
                  {task.description && (
                    <p className="text-xs text-[#94A3B8] mt-0.5 line-clamp-2">{task.description}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${PRIORITY_BADGE[task.priority]}`}>
                      {task.priority}
                    </span>
                    {task.due_date && (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                          isOverdue
                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                            : 'bg-white/[0.04] text-[#94A3B8] border-white/[0.08]'
                        }`}
                      >
                        {isOverdue && <AlertCircle className="w-3 h-3" />}
                        {formatDate(task.due_date)}
                      </span>
                    )}
                    {linked && (
                      <span className="text-[10px] font-mono text-[#22D3EE] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2 py-0.5 rounded-full">
                        {linked}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                  aria-label="Edit task"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  aria-label="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="px-6 py-12 text-center text-xs text-[#64748B]">
            No tasks in this view. Click &ldquo;Add Task&rdquo; to schedule a follow-up or project milestone.
          </div>
        )}
      </div>
    </div>
  );
}
