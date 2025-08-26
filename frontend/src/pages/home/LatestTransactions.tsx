import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getAllUsers } from "../../services/api";
import { IUser } from "../../types/User/IUser";
import { IoClipboardSharp } from "react-icons/io5";
import Loading from "@/components/Loading";
interface LatestUsersProps {
  Pattern: string;
}

const LatestUsers: React.FC<LatestUsersProps> = ({ Pattern }) => {
  const {
    data: Users,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["Users", Pattern],
    queryFn: async () => await getAllUsers(Pattern),
    enabled: !!Pattern,
  });

  if (isLoading || isFetching)
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className=" w-8 h-8">
          <Loading />
        </div>
      </div>
    );
  if (isError) refetch();

  if (!Users || Users.length === 0)
    return (
      <div className="w-full h-screen flex flex-col gap-3 items-center justify-center">
        <IoClipboardSharp size={150} className=" text-custom-grey" />
        <p className=" font-bold text-sm">no Users made yet..</p>
      </div>
    );

  return (
    <div className="w-full px-4 overflow-x-auto">
      <table className="min-w-full bg-white text-sm text-gray-600">
        <caption className="text-xl font-bold text-gray-800 mb-4">
          A list of your recent invoices.
        </caption>
        <thead>
          <tr className="border-b-2 border-gray-300">
            <th className="p-4 text-left">Invoice</th>
            <th className="p-4 text-left">Note</th>
            <th className="p-4 text-center">Amount</th>
            <th className="p-4 text-center">Currency</th>
            <th className="p-4 text-center">Date</th>
          </tr>
        </thead>
        <tbody>
          {Users?.sort(
            (a: IUser, b: IUser) =>
              new Date(b.UserDate).getTime() - new Date(a.UserDate).getTime()
          ).map((User: IUser) => (
            <tr
              key={User.Id}
              className="border-b border-gray-200 hover:bg-gray-50"
            >
              <td className="p-4 text-custom-grey font-bold">{User.Id}</td>
              <td className="p-4">{User.UserNote}</td>
              <td className="p-4 text-center">{User.Amount}</td>
              <td className="p-4 text-center">{User.Currency}</td>
              <td className="p-4 text-center text-custom-grey font-bold">
                {new Date(User.UserDate).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LatestUsers;
