"use client";

import NameCrud from "@/components/crud/NameCrud";
import { QUERY_KEYS } from "@/constants/queryKeys";
import {
  getSeatingAreas,
  createSeatingArea,
  updateSeatingArea,
  deleteSeatingArea,
} from "@/services";

export default function SeatingAreasPage() {
  return (
    <NameCrud
      title="Seating areas"
      itemLabel="seating area"
      description="Parts of the cafe that tables belong to."
      queryKey={QUERY_KEYS.SEATING_AREAS}
      listFn={getSeatingAreas}
      createFn={createSeatingArea}
      updateFn={updateSeatingArea}
      deleteFn={deleteSeatingArea}
    />
  );
}
