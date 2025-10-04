"use client";

import { getApplications } from "@/lib/api/applications";
import { Application } from "@/models/Application";
import { Award } from "@/models/Award";
import { DataList, Flex } from "@radix-ui/themes";
import { useState } from "react";

export default function AwardDetail({ award }: { award: Award }) {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchApplications() {
    if (isLoading || applications) {
      return;
    }
    try {
      setIsLoading(true);
      const response = await getApplications({
        zone: award.zone_id,
        date: award.entry,
      });
      setApplications(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Flex gap={"4"} justify='center'>
      <DataList.Root
        className="cursor-pointer border border-b-emerald-700 rounded p-2"
        onClick={fetchApplications}>
        <DataList.Item>
          <DataList.Label minWidth="88px">Award #</DataList.Label>
          <DataList.Value>{award.award_id}</DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label minWidth="88px">Application #</DataList.Label>
          <DataList.Value>{award.application_id}</DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label minWidth="88px">Date</DataList.Label>
          <DataList.Value>{award.entry}</DataList.Value>
        </DataList.Item>

        <DataList.Item>
          <DataList.Label minWidth="88px">Size</DataList.Label>
          <DataList.Value>{award.size}</DataList.Value>
        </DataList.Item>
      </DataList.Root>

      {isLoading && <p>Loading...</p>}

      {!!applications && (
        <div className="h-[146px] overflow-y-auto w-[300px]">
          <ul>
            {applications.map((item) => (
              <li key={item.application_id}>Application #{item.application_id} - Awarded: {item.awarded ? 'Yes' : 'No'}</li>
            ))}
          </ul>
        </div>
      )}
    </Flex>
  );
}
