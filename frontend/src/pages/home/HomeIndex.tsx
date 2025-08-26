import React, { useState } from "react";
import LatestUsers from "./LatestUsers";
import SearchUser from "./SearchUser";

const HomeIndex = () => {
  const [Pattern, setPattern] = useState("all");

  return (
    <section className=" w-full h-full flex flex-col">
      <SearchUser setPattern={setPattern} Pattern={Pattern} />
      <LatestUsers Pattern={Pattern} />
    </section>
  );
};

export default HomeIndex;
