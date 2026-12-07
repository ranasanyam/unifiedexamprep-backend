import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
async function main() {
    console.log("Seeding UnifiedExamPrep courses...");
    await prisma.course.upsert({
        where: { slug: "quantitative-aptitude-foundation" },
        update: {},
        create: {
            slug: "quantitative-aptitude-foundation",
            title: "Quantitative Aptitude (Basic to Advance)",
            exam: "IBPS / SBI / RRB PO & Clerk",
            level: "Zero to Mains",
            description: "30 Chapters & 114 Lectures designed to turn Maths into your highest-scoring subject—from Speed Maths to Mains Data Interpretation.",
            accent: "from-orange-500 to-amber-500",
            order: 1,
            chapters: {
                create: [
                    {
                        slug: "number-system",
                        number: 1,
                        title: "Number System & Classification",
                        description: "Master classification of numbers, divisibility rules, unit digit, and remainder theorem.",
                        playlistUrl: "https://www.youtube.com/playlist?list=PL_SAMPLE_NUMBERS",
                        lectures: {
                            create: [
                                {
                                    slug: "lecture-1-classification-of-numbers",
                                    number: 1,
                                    title: "Classification of Numbers & Basics",
                                    description: "Real, rational, irrational, prime, and composite numbers with exam shortcuts.",
                                    duration: "42 mins",
                                    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                                    classNotesPdf: "/pdfs/sample-class-notes.pdf",
                                    practiceSheetPdf: "/pdfs/sample-practice-sheet.pdf",
                                },
                                {
                                    slug: "lecture-2-divisibility-rules",
                                    number: 2,
                                    title: "Divisibility Rules (2 to 19)",
                                    description: "Fast divisibility checks and Prelims-level missing digit questions.",
                                    duration: "48 mins",
                                    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                                    classNotesPdf: "/pdfs/sample-class-notes.pdf",
                                    practiceSheetPdf: "/pdfs/sample-practice-sheet.pdf",
                                },
                            ],
                        },
                    },
                    {
                        slug: "percentage-and-ratio",
                        number: 2,
                        title: "Percentage & Fraction Shortcuts",
                        description: "Build the backbone of Arithmetic and Data Interpretation with fraction-to-percentage tables.",
                        playlistUrl: "https://www.youtube.com/playlist?list=PL_SAMPLE_PERCENT",
                        lectures: {
                            create: [
                                {
                                    slug: "lecture-1-fraction-conversion-table",
                                    number: 1,
                                    title: "Fraction to Percentage Mastery",
                                    description: "Convert complex percentages into fractions mentally in under 3 seconds.",
                                    duration: "45 mins",
                                    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                                    classNotesPdf: "/pdfs/sample-class-notes.pdf",
                                    practiceSheetPdf: "/pdfs/sample-practice-sheet.pdf",
                                },
                            ],
                        },
                    },
                ],
            },
        },
    });
    await prisma.course.upsert({
        where: { slug: "complete-reasoning-ability" },
        update: {},
        create: {
            slug: "complete-reasoning-ability",
            title: "Logical Reasoning Foundation",
            exam: "IBPS / SBI / RRB PO & Clerk",
            level: "Prelims + Mains",
            description: "Build crystal-clear logic from basic Syllogism and Inequalities to multi-variable Seating Arrangements and Mains Puzzles.",
            accent: "from-red-500 to-orange-500",
            order: 2,
            chapters: {
                create: [
                    {
                        slug: "alphabetical-series",
                        number: 1,
                        title: "Alphabetical & Alphanumeric Series",
                        description: "Position value memorization tricks and rapid-fire Prelims alphanumeric sets.",
                        playlistUrl: "https://www.youtube.com/playlist?list=PL_SAMPLE_ALPHA",
                        lectures: {
                            create: [
                                {
                                    slug: "lecture-1-alphanumeric-basics",
                                    number: 1,
                                    title: "Alphanumeric Series & Reverse Pairs",
                                    description: "Solve 5 marks of Prelims series in under 90 seconds with zero errors.",
                                    duration: "38 mins",
                                    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                                    classNotesPdf: "/pdfs/sample-class-notes.pdf",
                                    practiceSheetPdf: "/pdfs/sample-practice-sheet.pdf",
                                },
                            ],
                        },
                    },
                ],
            },
        },
    });
    console.log("Seeding completed.");
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
