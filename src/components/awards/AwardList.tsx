"use client";

import AwardDetail from "@/components/awards/AwardDetail";
import { getAwards } from "@/lib/api/awards";
import { Award } from "@/models/Award";
import { useAppContext } from "@/providers/AppProvider";
import { Button, Flex, Text } from "@radix-ui/themes";
import { useEffect, useState } from "react";

export default function AwardList() {
  const { selectedZone, isFetchingAwards, setIsFetchingAwards } =
    useAppContext();
  const [awards, setAwards] = useState<Award[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (!selectedZone) {
      setAwards([]);
      return;
    }

    setPage(0);
  }, [selectedZone]);

  useEffect(() => {
    if (!selectedZone) {
      return;
    }
    fetchAwards();
  }, [page]);

  async function fetchAwards() {
    try {
      const response = await getAwards({
        zone: selectedZone,
        limit: 5,
        page,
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
    setPage((p) => p + 1);
  }

  function handlePreviousPage() {
    if (page <= 0) {
      return;
    }
    setPage((p) => p - 1);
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
    <>
      <Flex direction="column" gap="6">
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
    </>
  );
}
