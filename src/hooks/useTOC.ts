import { useEffect, useState } from "react";

export type Heading = {
  id: string;
  title: string;
};

export function useTableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll("h2, h3")
    );

    const mappedHeadings = elements
      .filter(el => el.id)
      .map(el => ({
        id: el.id,
        title: el.textContent ?? "",
      }));

    setHeadings(mappedHeadings);
  }, []);

  return headings;
}
