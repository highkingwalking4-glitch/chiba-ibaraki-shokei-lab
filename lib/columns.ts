import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const COLUMNS_DIR = path.join(process.cwd(), "content", "columns");

export type ColumnMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
};

export function getAllColumns(): ColumnMeta[] {
  const files = fs.readdirSync(COLUMNS_DIR).filter((f) => f.endsWith(".mdx"));
  const columns = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(COLUMNS_DIR, file), "utf8");
    const { data } = matter(raw);
    return {
      slug,
      title: data.title as string,
      description: data.description as string,
      date: data.date as string,
    };
  });
  return columns.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getColumnSource(slug: string) {
  const filePath = path.join(COLUMNS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(raw);
  return {
    content,
    meta: {
      slug,
      title: data.title as string,
      description: data.description as string,
      date: data.date as string,
    },
  };
}
