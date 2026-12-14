"use client";

import NameCrud from "../components/NameCrud";
import {
  getSeatingAreas,
  createSeatingArea,
  updateSeatingArea,
  deleteSeatingArea,
} from "../../services";

export default function SeatingAreasPage() {
  return (
    <NameCrud
      title="Seating Areas"
      description="Indoor, outdoor, smoking, and more."
      queryKey="seating-areas"
      listFn={getSeatingAreas}
      createFn={createSeatingArea}
      updateFn={updateSeatingArea}
      deleteFn={deleteSeatingArea}
    />
  );
}
