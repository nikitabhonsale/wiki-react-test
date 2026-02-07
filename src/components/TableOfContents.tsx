import type { Heading } from "../hooks/useTOC";

type TableOfContentsProps = {
  nestedHeadings: Heading[];
};

export function TableOfContents({ nestedHeadings }: TableOfContentsProps) {
  return (
    <div className="col-12 col-md-4 col-lg-3">
      <div className="toc-sticky">
        <h2>Contents</h2>
        <ul>
          {nestedHeadings.map((heading) => (
            <li key={heading.id}>
              <a href={`#${heading.id}`}>{heading.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

