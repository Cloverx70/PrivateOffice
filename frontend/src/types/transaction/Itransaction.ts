export interface IUser {
  Id: string;
  Amount: number;
  Currency: "USD" | "LBP";
  UserNote: string;
  UserDate: Date;
}

export interface IcreateUser {
  Amount: number;
  Currency: "USD" | "LBP";
  UserNote: string;
}
