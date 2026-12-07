import type { Request, Response } from "express";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";

type CourseSlugParams = { courseSlug: string };
type ChapterSlugParams = CourseSlugParams & { chapterSlug: string };
type LectureSlugParams = ChapterSlugParams & { lectureSlug: string };
type ChapterWithLectures = Prisma.ChapterGetPayload<{
  include: { lectures: true };
}>;

// 1. GET /api/v1/courses -> All published courses with chapter counts
export const getAllCourses = async (_req: Request, res: Response) => {
  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true },
      orderBy: { order: "asc" },
      include: {
        _count: {
          select: { chapters: true },
        },
        chapters: {
          select: {
            _count: { select: { lectures: true } },
          },
        },
      },
    });

    const formatted = courses.map((course) => {
      const totalLectures = course.chapters.reduce(
        (sum, ch) => sum + ch._count.lectures,
        0
      );
      return {
        id: course.id,
        slug: course.slug,
        title: course.title,
        exam: course.exam,
        level: course.level,
        description: course.description,
        accent: course.accent,
        chaptersCount: course._count.chapters,
        lecturesCount: totalLectures,
      };
    });

    res.status(200).json({ success: true, data: formatted });
  } catch (error) {
    console.error("getAllCourses error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch courses" });
  }
};

// 2. GET /api/v1/courses/:courseSlug -> Single course + all its chapters
export const getCourseBySlug = async (
  req: Request<CourseSlugParams>,
  res: Response
) => {
  try {
    const { courseSlug } = req.params;

    const course = await prisma.course.findUnique({
      where: { slug: courseSlug },
      include: {
        chapters: {
          orderBy: { number: "asc" },
          include: {
            _count: { select: { lectures: true } },
          },
        },
      },
    });

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    res.status(200).json({ success: true, data: course });
  } catch (error) {
    console.error("getCourseBySlug error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch course" });
  }
};

// 3. GET /api/v1/courses/:courseSlug/chapters/:chapterSlug -> Chapter + all lectures
export const getChapterLectures = async (
  req: Request<ChapterSlugParams>,
  res: Response
) => {
  try {
    const { courseSlug, chapterSlug } = req.params;

    const course = await prisma.course.findUnique({
      where: { slug: courseSlug },
      select: { id: true, slug: true, title: true, accent: true },
    });

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    const chapter: ChapterWithLectures | null = await prisma.chapter.findUnique({
      where: {
        courseId_slug: {
          courseId: course.id,
          slug: chapterSlug,
        },
      },
      include: {
        lectures: {
          orderBy: { number: "asc" },
        },
      },
    });

    if (!chapter) {
      return res.status(404).json({ success: false, message: "Chapter not found" });
    }

    res.status(200).json({
      success: true,
      data: {
        course,
        chapter,
      },
    });
  } catch (error) {
    console.error("getChapterLectures error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch chapter lectures" });
  }
};

// 4. GET /api/v1/courses/:courseSlug/chapters/:chapterSlug/lectures/:lectureSlug
export const getLectureDetails = async (
  req: Request<LectureSlugParams>,
  res: Response
) => {
  try {
    const { courseSlug, chapterSlug, lectureSlug } = req.params;

    const course = await prisma.course.findUnique({
      where: { slug: courseSlug },
      select: { id: true, slug: true, title: true },
    });

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    const chapter: ChapterWithLectures | null = await prisma.chapter.findUnique({
      where: {
        courseId_slug: {
          courseId: course.id,
          slug: chapterSlug,
        },
      },
      include: {
        lectures: {
          orderBy: { number: "asc" },
        },
      },
    });

    if (!chapter) {
      return res.status(404).json({ success: false, message: "Chapter not found" });
    }

    const idx = chapter.lectures.findIndex((l) => l.slug === lectureSlug);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Lecture not found" });
    }

    res.status(200).json({
      success: true,
      data: {
        course,
        chapter: {
          id: chapter.id,
          slug: chapter.slug,
          number: chapter.number,
          title: chapter.title,
          playlistUrl: chapter.playlistUrl,
        },
        lecture: chapter.lectures[idx],
        prevLecture: chapter.lectures[idx - 1] ?? null,
        nextLecture: chapter.lectures[idx + 1] ?? null,
      },
    });
  } catch (error) {
    console.error("getLectureDetails error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch lecture details" });
  }
};