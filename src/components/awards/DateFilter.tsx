"use client";

import { useAppContext } from "@/providers/AppProvider";
import { Button } from "@radix-ui/themes";
import { DateTime } from "luxon";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function DateFilter() {
  const { startDate, endDate, setDates } = useAppContext();
  const [inputStartDate, setInputStartDate] = useState("");
  const [inputEndDate, setInputEndDate] = useState("");
  const formatString = "yyyy-mm-dd";

  useEffect(() => {
    setInputStartDate(startDate);
    setInputEndDate(endDate);
  }, [startDate, endDate]);

  function handleSearch() {
    toast.dismiss();
    const start = DateTime.fromFormat(inputStartDate, formatString);
    if (!start.isValid) {
      toast.error("Start date is not valid");
      return;
    }

    const end = DateTime.fromFormat(inputEndDate, formatString);
    if (!end.isValid) {
      toast.error("End date is not valid");
      return;
    }

    if (start > end) {
      toast.error("Start date can not be after end date");
      return;
    }

    toast.success("Dates are valid");
    setDates(inputStartDate, inputEndDate);
  }

  return (
    <div className="flex items-center space-x-2 justify-center">
      <input
        className="bg-gray-50"
        type="text"
        name="start_date"
        id="start_date"
        placeholder={"Start date " + formatString}
        value={inputStartDate}
        onChange={(e) => setInputStartDate(e.target.value)}
      />
      <input
        className="bg-gray-50"
        type="text"
        name="end_date"
        id="end_date"
        placeholder={"End date " + formatString}
        value={inputEndDate}
        onChange={(e) => setInputEndDate(e.target.value)}
      />
      <Button onClick={handleSearch}>Search</Button>
    </div>
  );
}
