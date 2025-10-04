"use client";

import { getAwards } from "@/lib/api/awards";
import { Award } from "@/models/Award";
import { useAppContext } from "@/providers/AppProvider";
import { useEffect, useState } from "react";
import AwardDetail from "@/components/awards/AwardDetail";
import { Button, Flex, Text } from "@radix-ui/themes";

export default function AwardList() {
  const {
    selectedZone,
    startDate,
    endDate,
    isFetchingAwards,
    setIsFetchingAwards,
  } = useAppContext();
  const [awards, setAwards] = useState<Award[]>([]);
  const [page, setPage] = useState(-1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (!selectedZone) {
      setPage(-1);
      setAwards([]);
      return;
    }
    setPage(0);
  }, [selectedZone, startDate, endDate]);

  useEffect(() => {
    if (!selectedZone) {
      return;
    }
    fetchAwards();
  }, [page, selectedZone, startDate, endDate]);

  async function fetchAwards() {
    try {
      setIsFetchingAwards(true);
      const response = await getAwards({
        zone: selectedZone,
        limit: 5,
        page,
        date: startDate,
      });
      setAwards(response.data);
      setTotalPages(response.pagination.total_pages);
    } catch (error: unknown) {
      console.log(error);
    } finally {
      setIsFetchingAwards(false);
    }
  }

  function handleNextPage() {
    if (page >= totalPages - 1) {
      return;
    }
    setPage((prev) => prev + 1);
  }

  function handlePreviousPage() {
    if (page <= 0) {
      return;
    }
    setPage((prev) => prev - 1);
  }

  if (!selectedZone) {
    return <p className="text-center">No zone selected</p>;
  }

  if (awards.length == 0) {
    return <p className="text-center">No awards found</p>;
  }

  if (isFetchingAwards) {
    return <p className="text-center">Fetching...</p>;
  }

  return (
    <div className="flex items-center flex-col p-3 mx-auto space-y-3">
      <Flex direction="column" gap="4">
        {awards.map((item) => (
          <AwardDetail key={item.award_id} award={item} />
        ))}
      </Flex>
      <Flex direction="row" gap="4">
        <Button disabled={page <= 0} onClick={handlePreviousPage}>
          Prev
        </Button>
        <Text>
          {page + 1}/{totalPages + 1}
        </Text>
        <Button disabled={page >= totalPages - 1} onClick={handleNextPage}>
          Next
        </Button>
      </Flex>
    </div>
  );
}
