export interface ITicket {
  id: number;
  senderFullName: string;
  senderUsername: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  isShown: boolean;
  date: string;
  response?: ITicketResponse;
}
export interface ITicketResponse {
  id: number;
  title: string;
  description: string;
  date: string;
  isSeen: boolean;
}
