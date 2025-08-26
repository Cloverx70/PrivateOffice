import ValueInput from "@/components/inputs/ValueInput";
import Loading from "@/components/Loading";
import { useToast } from "@/hooks/use-toast";
import { createUser } from "@/services/api";
import { IcreateUser } from "@/types/User/IUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { ChangeEvent, useState } from "react";

type CreateUserDialogProps = {
  addUserText?: string;
  cancelText?: string;
  onCancel: () => void;
  setCreateUserDialogScreen: React.Dispatch<React.SetStateAction<boolean>>;
};

const CreateUserDialog: React.FC<CreateUserDialogProps> = ({
  addUserText = "Create",
  cancelText = "Cancel",
  onCancel,
  setCreateUserDialogScreen,
}) => {
  const [UserDto, setUserDto] = useState<IcreateUser>({
    Amount: 0.0,
    UserNote: "",
    Currency: "USD",
  });

  const client = useQueryClient();
  const { toast } = useToast();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (UserDto: IcreateUser) => await createUser(UserDto),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["Users"] });
      setCreateUserDialogScreen(false);
      toast({
        title: "Success!",
        description: "Your transation went through successfully..",
      });
    },
    onError: (error) => console.log(error),
  });

  const handleOnChangeAmount = (e: ChangeEvent<HTMLInputElement>) => {
    if (UserDto.Amount < 0) {
      setUserDto({ ...UserDto, Amount: 0 });
      return;
    }

    setUserDto({
      ...UserDto,
      Amount: parseFloat(e.target.value),
    });
  };

  const handleOnClickCheckout = (
    note: string,
    amount: number,
    currency: "USD" | "LBP"
  ) => {
    let errors: Array<{}> = [];

    if (note.length <= 0) {
      errors.push({
        note: "note should not be empty",
      });
      return errors;
    }

    if (amount <= 0) {
      errors.push({
        amount: "ammount should be greater than 0",
      });
      return;
    }

    if (currency !== "LBP" && currency !== "USD") {
      errors.push({
        currency: "currency could either be USD or LBP",
      });
      return;
    }
    mutateAsync(UserDto);
  };

  return (
    <div className=" w-full h-[35%] mx-auto p-6 bg-white rounded-bl-lg rounded-br-lg shadow-md flex flex-col items-center justify-between">
      <header className=" w-full h-[80%] flex flex-col items-start gap-2 text-sm">
        <div className="flex flex-col w-full">
          <label htmlFor="">Note</label>
          <ValueInput
            placeholder="Type your note here.."
            onChange={(e) =>
              setUserDto({
                ...UserDto,
                UserNote: e.target.value,
              })
            }
            type="text"
            value={UserDto.UserNote}
          />
        </div>
        <div className=" flex w-full items-end gap-5">
          <div className=" flex flex-col w-20 ">
            <label htmlFor="">Amount</label>
            <ValueInput
              placeholder="ex: 20"
              onChange={(e) => handleOnChangeAmount(e)}
              type="number"
              value={UserDto.Amount.toString()}
            />
          </div>
          <div className="flex flex-col ">
            <select
              name=""
              id=""
              defaultValue={"USD"}
              className=" py-1 px-1.5 text-xs rounded-md"
              onChange={(e) =>
                setUserDto({
                  ...UserDto,
                  Currency: e.target.value as "USD" | "LBP",
                })
              }
            >
              <option value="USD">USD</option>
              <option value="LBP">LBP</option>
            </select>
          </div>
        </div>
      </header>

      <div className="w-full h-[20%]  flex items-end justify-end gap-4 text-sm  font-semibold">
        <button
          className="w-28 h-8 flex items-center justify-center text-gray-700 bg-gray-200 rounded"
          onClick={onCancel}
        >
          {cancelText}
        </button>
        <button
          className="w-28 h-8 flex items-center justify-center text-white bg-custom-grey rounded"
          onClick={() =>
            handleOnClickCheckout(
              UserDto.UserNote,
              UserDto.Amount,
              UserDto.Currency
            )
          }
        >
          {isPending ? (
            <div className=" w-2 h-2">
              <Loading />
            </div>
          ) : (
            addUserText
          )}
        </button>
      </div>
    </div>
  );
};

export default CreateUserDialog;
