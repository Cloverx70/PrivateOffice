import { IcreateUser } from "@/types/User/IUser";
import axiosInstance from "./axiosInstance";

export async function getAllUsers(pattern: string) {
  try {
    const res = await axiosInstance.get(
      `/User/get-all-Users?pattern=${pattern}`
    );

    return res.data || [];
  } catch (error: any) {
    console.log(error.message);
  }
}

export async function createUser(UserDto: IcreateUser) {
  try {
    const res = await axiosInstance.post("/User/add-User", {
      ...UserDto,
    });

    if (!res.data || res.data.code === 200) throw new Error();

    return res.data;
  } catch (error: any) {
    console.error(error.message);
  }
}
