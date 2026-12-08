import { HomeView } from "@/components/home/HomeView";

import { EXERCISES } from "./ejercicios/exercises";
import { QUIZ as QUIZ_1P } from "./electrostatica-teoria/content";
import { QUIZ as QUIZ_2P } from "./magnetismo-teoria/content";

export default function Page() {
  return (
    <HomeView
      theoryCount={QUIZ_1P.length + QUIZ_2P.length}
      exerciseCount={EXERCISES.length}
    />
  );
}
