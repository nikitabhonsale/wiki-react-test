import { TableOfContents } from "../components/TableOfContents";
import { useTableOfContents } from "../hooks/useTOC";

export function Experiments() {
  const headings = useTableOfContents();
  return (
    <>
      <div className="row mt-4">
         <TableOfContents nestedHeadings={headings} />
        <div className="col-12 col-md-8 col-lg-9">
          <section className="row mt-4">
            <h2 id="unique-name-per-header">actual header</h2>
            <p>
              insert content here!
            </p>
          </section>
          <section className="row mt-4">
            <h2 id="unique-name-per-header2">actual header, pt 2</h2>
            <p>
              Donec molestie risus non metus fringilla pretium. Quisque tempor quis 
              magna ut rhoncus. Curabitur et velit consequat, mattis justo a, 
              consectetur mi. Donec ut mauris efficitur, semper leo sed, pharetra magna. 
              Proin sollicitudin metus id quam malesuada viverra. Duis porttitor massa at 
              enim sollicitudin vulputate. Sed sed metus nec justo commodo sollicitudin. 
              Fusce accumsan non dui in auctor. Suspendisse a ipsum eu arcu posuere 
              condimentum a nec dui. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
