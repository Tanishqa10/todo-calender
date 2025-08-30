export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'due';
  createdAt: string;
}

export interface CalendarTileProperties {
  date: Date;
  view: string;
}