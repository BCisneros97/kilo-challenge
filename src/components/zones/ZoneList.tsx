"use client";

import { Zone } from "@/models/Zone";
import { useAppContext } from "@/providers/AppProvider";
import { Button, Flex, RadioCards, Text } from "@radix-ui/themes";

export default function ZoneList({ zones }: { zones: Zone[] }) {
  const { selectedZone, setSelectedZone, isFetchingAwards, setDates } =
    useAppContext();

  function handleValueChanged(value: string) {
    setSelectedZone(!!value ? +value : undefined);
  }

  function handleClear() {
    setSelectedZone(undefined);
    setDates("", "");
  }

  return (
    <>
      <RadioCards.Root
        columns={{ initial: "1", sm: "3" }}
        disabled={isFetchingAwards}
        value={String(selectedZone)}
        onValueChange={handleValueChanged}>
        {zones.map((item) => (
          <RadioCards.Item
            className="cursor-pointer"
            key={item.zone_id}
            onClick={() => {
              if (selectedZone == item.zone_id) {
                setSelectedZone(undefined);
              }
            }}
            value={String(item.zone_id)}>
            <Flex direction="column" width="100%">
              <Text weight="bold">Zone {item.zone_id}</Text>
              <Text>{item.name}</Text>
            </Flex>
          </RadioCards.Item>
        ))}
      </RadioCards.Root>
      <Button onClick={handleClear}>Clear filters</Button>
    </>
  );
}
