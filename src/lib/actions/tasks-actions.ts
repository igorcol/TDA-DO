"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createTask(title: string, isTomorrow: boolean) {
    if (!title.trim()) return;

    const targetDate = new Date();
    if (isTomorrow) targetDate.setDate(targetDate.getDate() + 1);

    await prisma.task.create({
        data: {
            title,
            targetDate
        }
    });

    revalidatePath("/");
}