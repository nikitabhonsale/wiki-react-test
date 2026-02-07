import { TableOfContents } from "../components/TableOfContents";
import { useTableOfContents } from "../hooks/useTOC";

export function Education() {
  const headings = useTableOfContents();

  return (
    <div className="row mt-4">
      {/* TOC column */}
      <TableOfContents nestedHeadings={headings} />

      {/* Content column */}
      <div className="col-12 col-md-8 col-lg-9">
        <section className="row mt-4">
          <div className="col">
            <div className="bd-callout bd-callout-info">
              <h4>Best Education</h4>
              <p>
                Innovative educational tools and outreach activities have the
                ability to establish a two-way dialogue with new communities by
                discussing public values and the science behind synthetic biology.
                How have you developed new opportunities to include more people in
                shaping synthetic biology?
              </p>
              <hr />
              <p>
                Visit the{" "}
                <a href="https://competition.igem.org/judging/special-prizes">
                  Special Prizes page
                </a>{" "}
                for more information.
              </p>
            </div>
          </div>
        </section>

        <section className="row mt-4">
          <div className="col">
            <h2 id="shyaam-was-here">hello</h2>
            <p>
              Morbi bibendum eros nec risus gravida venenatis. Proin tristique
              nunc ac placerat laoreet. Nulla nec turpis placerat, pharetra felis
              eu, imperdiet arcu.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
