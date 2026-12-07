import { Router } from "express";
import {
  getAllCourses,
  getCourseBySlug,
  getChapterLectures,
  getLectureDetails,
} from "./course.controller.js";

const router = Router();

router.get("/", getAllCourses);
router.get("/:courseSlug", getCourseBySlug);
router.get("/:courseSlug/chapters/:chapterSlug", getChapterLectures);
router.get(
  "/:courseSlug/chapters/:chapterSlug/lectures/:lectureSlug",
  getLectureDetails
);

export default router;