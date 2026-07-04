import { readFile } from "node:fs/promises";
import { join } from "node:path";




export async function loadCardFonts() {
  const f = (name: string) => readFile(join(process.cwd(), "app", "fonts", name));
  const [cond, medium, bold] = await Promise.all([
    f("DINPro-Cond.otf"),
    f("DINPro-CondMedium.otf"),
    f("DINPro-CondBold.otf"),
  ]);
  return [
    { name: "DINPro", data: cond, weight: 400 as const, style: "normal" as const },
    { name: "DINPro", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "DINPro", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}
