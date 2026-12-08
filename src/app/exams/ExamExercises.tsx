"use client";

import { ExerciseView } from "../ejercicios/EjerciciosPage";
import { EXERCISES } from "../ejercicios/exercises";

/** Los ejercicios traen funciones (no serializables): se buscan por id acá. */
export function ExamExercises({ ids }: { ids: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      {ids.map((id) => {
        const e = EXERCISES.find((x) => x.id === id);
        return e ? <ExerciseView key={id} exercise={e} /> : null;
      })}
    </div>
  );
}
