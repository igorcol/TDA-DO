"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";


// * CREATE TASK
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

// * UPDATE TASK (COMPLETAR)
export async function toggleTask(id: string, isCompleted: boolean) {
    await prisma.task.update({
        where: {id},
        data: {
            isCompleted,
            completedAt: isCompleted ? new Date() : null
        }
    });

    revalidatePath("/");
}

// * DELETE TASK
export async function deleteTask(id: string) {
    await prisma.task.delete({
        where: {id}
    });

    revalidatePath("/");
}