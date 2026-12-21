import { Prisma, PrismaClient } from "@prisma/client";
import { essaysData } from "../src/app/essays/essaysData.ts";

const prisma = new PrismaClient();

function toInputJson(value: unknown): Prisma.InputJsonValue {
    return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

async function main() {
    let inserted = 0;
    let updated = 0;

    for (const essay of essaysData) {
        const existing = await prisma.essay.findUnique({
            where: { id: essay.id },
            select: { id: true },
        });

        await prisma.essay.upsert({
            where: { id: essay.id },
            create: {
                id: essay.id,
                slug: essay.slug,
                title: essay.title,
                seoTitle: essay.seoTitle,
                metaDescription: essay.metaDescription,
                author: essay.author ?? null,
                publishedAt: essay.publishedAt ?? null,
                category: essay.category ?? null,
                image: essay.image,
                imagePosition: essay.imagePosition
                    ? toInputJson(essay.imagePosition)
                    : Prisma.DbNull,
                imageScale: essay.imageScale
                    ? toInputJson(essay.imageScale)
                    : Prisma.DbNull,
                lead: essay.lead,
                body: toInputJson(essay.body),
                isPublished: true,
            },
            update: {
                slug: essay.slug,
                title: essay.title,
                seoTitle: essay.seoTitle,
                metaDescription: essay.metaDescription,
                author: essay.author ?? null,
                publishedAt: essay.publishedAt ?? null,
                category: essay.category ?? null,
                image: essay.image,
                imagePosition: essay.imagePosition
                    ? toInputJson(essay.imagePosition)
                    : Prisma.DbNull,
                imageScale: essay.imageScale
                    ? toInputJson(essay.imageScale)
                    : Prisma.DbNull,
                lead: essay.lead,
                body: toInputJson(essay.body),
                isPublished: true,
            },
        });

        if (existing) {
            updated += 1;
        } else {
            inserted += 1;
        }
    }

    console.log(`Essay synchronization complete: ${inserted} inserted, ${updated} updated.`);
}

main()
    .catch((error: unknown) => {
        console.error("Essay import failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
