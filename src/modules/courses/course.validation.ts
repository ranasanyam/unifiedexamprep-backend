import * as z from "zod";

const slugRule = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens");

export const createCourseSchema = z.object({
  slug: slugRule,
  title: z.string().trim().min(3).max(150),
  exam: z.string().trim().min(2).max(100),
  level: z.string().trim().min(2).max(60),
  description: z.string().trim().min(5).max(1000),
  accent: z.string().trim().min(3).max(80).default("from-orange-500 to-amber-500"),
  order: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const updateCourseSchema = createCourseSchema.partial();

export const createChapterSchema = z.object({
  courseId: z.string().trim().min(1),
  slug: slugRule,
  number: z.coerce.number().int().min(1),
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().min(5).max(1000),
  playlistUrl: z.string().trim().url("Must be a valid YouTube playlist URL"),
});

export const updateChapterSchema = createChapterSchema.partial();

export const createLectureSchema = z.object({
  chapterId: z.string().trim().min(1),
  slug: slugRule,
  number: z.coerce.number().int().min(1),
  title: z.string().trim().min(2).max(180),
  description: z.string().trim().min(5).max(1000),
  duration: z.string().trim().min(2).max(40),
  youtubeUrl: z.string().trim().url("Must be a valid YouTube URL"),
  classNotesPdf: z.string().trim().min(1),
  practiceSheetPdf: z.string().trim().min(1),
});

export const updateLectureSchema = createLectureSchema.partial();