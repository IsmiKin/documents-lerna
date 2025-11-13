export type NotificationList = Notification[];
export interface Notification {
    Timestamp: Date;
    UserID: string;
    UserName: string;
    DocumentID: string;
    DocumentTitle: string;
}
