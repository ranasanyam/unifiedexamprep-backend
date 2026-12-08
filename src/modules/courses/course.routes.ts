// import { Router } from "express";
// import {
//   getAllCourses,
//   getCourseBySlug,
//   getChapterLectures,
//   getLectureDetails,
// } from "./course.controller.js";

// const router = Router();

// router.get("/", getAllCourses);
// router.get("/:courseSlug", getCourseBySlug);
// router.get("/:courseSlug/chapters/:chapterSlug", getChapterLectures);
// router.get(
//   "/:courseSlug/chapters/:chapterSlug/lectures/:lectureSlug",
//   getLectureDetails
// );

// export default router;



import { Router } from "express";
import {
  getAllCourses,
  getCourseBySlug,
  getChapterLectures,
  getLectureDetails,
} from "./course.controller.js";
import {
  createCourse,
  updateCourse,
  deleteCourse,
  createChapter,
  updateChapter,
  deleteChapter,
  createLecture,
  updateLecture,
  deleteLecture,
} from "./course.admin.controller.js";
import { authenticate, requireRole } from "../../middleware/auth.middleware.js";

const router = Router();

// Public Read Routes (Students)
router.get("/", getAllCourses);
router.get("/:courseSlug", getCourseBySlug);
router.get("/:courseSlug/chapters/:chapterSlug", getChapterLectures);
router.get(
  "/:courseSlug/chapters/:chapterSlug/lectures/:lectureSlug",
  getLectureDetails
);

// Protected Write Routes (Admin & Faculty)
router.post("/", authenticate, requireRole("ADMIN"), createCourse);
router.put("/:id", authenticate, requireRole("ADMIN"), updateCourse);
router.delete("/:id", authenticate, requireRole("ADMIN"), deleteCourse);

router.post("/chapters", authenticate, requireRole("ADMIN", "FACULTY"), createChapter);
router.put("/chapters/:id", authenticate, requireRole("ADMIN", "FACULTY"), updateChapter);
router.delete("/chapters/:id", authenticate, requireRole("ADMIN"), deleteChapter);

router.post("/lectures", authenticate, requireRole("ADMIN", "FACULTY"), createLecture);
router.put("/lectures/:id", authenticate, requireRole("ADMIN", "FACULTY"), updateLecture);
router.delete("/lectures/:id", authenticate, requireRole("ADMIN"), deleteLecture);

export default router;