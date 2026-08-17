import { createFileRoute } from "@tanstack/react-router";
import { LessonPage } from "@/components/lesson-page";

export const Route = createFileRoute("/")({
  component: LessonPage,
});
