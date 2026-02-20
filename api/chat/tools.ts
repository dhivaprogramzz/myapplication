import { tool } from 'ai';
import { z } from 'zod';

export const getTimeTable = tool({
  description :"Get Latest time table of various classes",
  inputSchema: z.object({
    class: z.number().int().describe("class number (between 1 and 4)"),
    batch: z.string().describe("batch A or batch B (students from one class are divided into batch a and b)")
  }),
  execute: async ({ class: classNumber, batch }: { class: number; batch: string }) => {
    const timetable: Record<
      number,
      Record<string, string[]>
    > = {
      1: {
        A: ["8:30-9:30 DSA", "10:30-11:30 OOP"],
        B: ["9:30-10:30 Math", "11:30-12:30 Physics"],
      },
      2: {
        A: ["8:30-9:30 DBMS", "10:30-11:30 OS"],
        B: ["9:30-10:30 English", "11:30-12:30 Chemistry"],
      },
      3: {
        A: ["8:30-9:30 Networks", "10:30-11:30 AI"],
        B: ["9:30-10:30 History", "11:30-12:30 Geography"],
      },
      4: {
        A: ["8:30-9:30 ML", "10:30-11:30 Ethics"],
        B: ["9:30-10:30 Art", "11:30-12:30 PE"],
      },
    };

    const classData = timetable[classNumber];
    if (!classData) {
      return [`No timetable found for class ${classNumber}`];
    }
    const batchUpper = (batch || '').toUpperCase();
    if (!classData[batchUpper]) {
      return [`No timetable found for class ${classNumber} batch ${batch}`];
    }
    return classData[batchUpper];
  }
})

export const tools = {
  getTimeTable,
};


