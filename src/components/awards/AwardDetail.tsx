import { Award } from "@/models/Award";
import { DataList } from "@radix-ui/themes";

export default function AwardDetail({ award }: { award: Award }) {
  return (
    <DataList.Root>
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
  );
}
