export type Priority = 'Low' | 'Medium' | 'High' | 'Highest';
export type Status = 'To Do' | 'In Progress' | 'QA' | 'Revision' | 'Completed';

export interface FormData {
  // Step 1: Ticket Identification
  ticketTitle: string;
  clientName: string;
  board: string;
  epic: string;

  // Step 2: Status & Priority
  dueDate: string;
  dueTime: string;
  priority: Priority;
  status: Status;

  // Step 3: Project Content
  projectOverview: string;
  clientRequirement: string;

  // Step 4: Work Details
  workPerformed: string;
  skillsRequired: string[];

  // Step 5: Team & Workflow
  reporter: string;
  assignedTo: string;
  qaReview: string;
  workflowSummary: string;

  // Step 6: Timeline
  taskCreatedDate: string;
  taskCompletedDate: string;
  finalStatus: string;
}

export const INITIAL_DATA: FormData = {
  ticketTitle: '',
  clientName: '',
  board: 'Gig Task Board',
  epic: '',
  dueDate: '',
  dueTime: '',
  priority: 'Medium',
  status: 'To Do',
  projectOverview: '',
  clientRequirement: '',
  workPerformed: '',
  skillsRequired: [],
  reporter: '',
  assignedTo: '',
  qaReview: '',
  workflowSummary: 'To Do → QA → Completed',
  taskCreatedDate: '',
  taskCompletedDate: '',
  finalStatus: 'Done',
};
