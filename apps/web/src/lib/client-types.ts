import type { RecordModel } from 'pocketbase';
export interface Client extends RecordModel { name:string; email:string; phone:string; service:string; property:string; location:string; message:string; stage:string; notes:string; followup:string; created:string; }
