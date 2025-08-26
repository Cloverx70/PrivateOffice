import React, { useState } from "react";
import SearchInput from "../../components/inputs/SearchInput";
import { TbUserDollar } from "react-icons/tb";
import CreateUserDialog from "./createUserDialog";

interface SearchUserProps {
  setPattern: React.Dispatch<React.SetStateAction<string>>;
  Pattern: string;
}

const SearchUser: React.FC<SearchUserProps> = ({ Pattern, setPattern }) => {
  const handleOnChangeInput = (pattern: string) => {
    setPattern(pattern);
  };

  const [CreateUserDialogScreen, setCreateUserDialogScreen] = useState(false);

  return (
    <div className=" p-2 w-full h-[16%] flex flex-col gap-2 bg-white">
      <div className="w-full flex justify-between">
        <div className="w-full flex gap-5 items-center justify-start">
          <div className="w-11 h-11 bg-custom-grey flex items-center rounded-md justify-center ">
            <TbUserDollar size={25} className=" text-center " color="white" />
          </div>
          <p className="text-lg font-bold">Latest Users</p>
        </div>
        <div className=" w-[20%] flex items-center justify-end">
          <button
            className=" px-4 py-1.5 rounded-md text-white text-sm font-semibold bg-custom-grey"
            onClick={() => setCreateUserDialogScreen(true)}
          >
            Create User
          </button>
        </div>
        {CreateUserDialogScreen && (
          <>
            <div className="fixed inset-0 bg-black/20 z-10"></div>

            <div className="w-full h-full fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <CreateUserDialog
                onCancel={() => setCreateUserDialogScreen(false)}
                setCreateUserDialogScreen={setCreateUserDialogScreen}
              />
            </div>
          </>
        )}
      </div>

      <div className=" w-full flex items-center justify-center ">
        <SearchInput pattern={Pattern} onChange={handleOnChangeInput} />
      </div>
    </div>
  );
};

export default SearchUser;
