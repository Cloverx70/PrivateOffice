import React, { ChangeEvent } from "react";

interface IvalueInput {
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  type: string;
  value: string;
}

const ValueInput: React.FC<IvalueInput> = ({
  placeholder,
  onChange,
  type,
  value,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={(e) => onChange(e)}
      value={value}
      className="w-full h-8 p-2  focus:outline-none border-2 text-sm placeholder:text-custom-grey text-custom-grey border-custom-grey"
    />
  );
};

export default ValueInput;
