
import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";

type IdParams = { id: string };

/* ---------- COURSES ---------- */
export const createCourse = async (req: Request, res: Response) => {
  try {
    const { slug, title, exam, level, description, accent, order, isPublished } = req.body;
    const course = await prisma.course.create({
      data: { slug, title, exam, level, description, accent, order, isPublished },
    });
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    console.error("createCourse error:", error);
    res.status(500).json({ success: false, message: "Failed to create course" });
  }
};

export const updateCourse = async (req: Request<IdParams>, res: Response) => {
  try {
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    console.error("updateCourse error:", error);
    res.status(500).json({ success: false, message: "Failed to update course" });
  }
};

export const deleteCourse = async (req: Request<IdParams>, res: Response) => {
  try {
    await prisma.course.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Course deleted" });
  } catch (error) {
    console.error("deleteCourse error:", error);
    res.status(500).json({ success: false, message: "Failed to delete course" });
  }
};

/* ---------- CHAPTERS ---------- */
export const createChapter = async (req: Request, res: Response) => {
  try {
    const { courseId, slug, number, title, description, playlistUrl } = req.body;
    const chapter = await prisma.chapter.create({
      data: { courseId, slug, number: Number(number), title, description, playlistUrl },
    });
    res.status(201).json({ success: true, data: chapter });
  } catch (error) {
    console.error("createChapter error:", error);
    res.status(500).json({ success: false, message: "Failed to create chapter" });
  }
};

export const updateChapter = async (req: Request<IdParams>, res: Response) => {
  try {
    const chapter = await prisma.chapter.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.status(200).json({ success: true, data: chapter });
  } catch (error) {
    console.error("updateChapter error:", error);
    res.status(500).json({ success: false, message: "Failed to update chapter" });
  }
};

export const deleteChapter = async (req: Request<IdParams>, res: Response) => {
  try {
    await prisma.chapter.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Chapter deleted" });
  } catch (error) {
    console.error("deleteChapter error:", error);
    res.status(500).json({ success: false, message: "Failed to delete chapter" });
  }
};

/* ---------- LECTURES ---------- */
export const createLecture = async (req: Request, res: Response) => {
  try {
    const {
      chapterId,
      slug,
      number,
      title,
      description,
      duration,
      youtubeUrl,
      classNotesPdf,
      practiceSheetPdf,
    } = req.body;

    const lecture = await prisma.lecture.create({
      data: {
        chapterId,
        slug,
        number: Number(number),
        title,
        description,
        duration,
        youtubeUrl,
        classNotesPdf,
        practiceSheetPdf,
      },
    });
    res.status(201).json({ success: true, data: lecture });
  } catch (error) {
    console.error("createLecture error:", error);
    res.status(500).json({ success: false, message: "Failed to create lecture" });
  }
};

export const updateLecture = async (req: Request<IdParams>, res: Response) => {
  try {
    const lecture = await prisma.lecture.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.status(200).json({ success: true, data: lecture });
  } catch (error) {
    console.error("updateLecture error:", error);
    res.status(500).json({ success: false, message: "Failed to update lecture" });
  }
};

export const deleteLecture = async (req: Request<IdParams>, res: Response) => {
  try {
    await prisma.lecture.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Lecture deleted" });
  } catch (error) {
    console.error("deleteLecture error:", error);
    res.status(500).json({ success: false, message: "Failed to delete lecture" });
  }
};