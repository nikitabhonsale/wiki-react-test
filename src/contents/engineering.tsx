import { TableOfContents } from "../components/TableOfContents";
import { useTableOfContents } from "../hooks/useTOC";

export function Engineering() {
  const headings = useTableOfContents();
  return (
  <div className="row mt-4">
    {/* Table of Contents */}
    <TableOfContents nestedHeadings={headings} />

    {/* Main content */}
    <div className="col-12 col-md-8 col-lg-9">
      <section id="silver-medal-criterion-1" className="row mt-4">
        <div className="col">
          <div className="bd-callout bd-callout-info">
            <h4>Silver Medal Criterion #1</h4>
            <p>
              Demonstrate engineering success in a technical aspect of your
              project by going through at least one iteration of the engineering
              design cycle.
            </p>
            <hr />
            <p>
              Visit the{" "}
              <a href="https://competition.igem.org/judging/medals">
                Medals page
              </a>{" "}
              for more information.
            </p>
          </div>
        </div>
      </section>

      <section id="tips-for-success" className="row mt-4">
        <div className="col">
          <h2 id="tips-for-success">Tips for Success</h2>
          <hr />
          <p>
            Engineering success can be achieved by documenting your effort to
            follow the engineering design cycle: Design → Build → Test → Learn
          </p>
          <p>
            We invite you to think about ways to tackle and solve one or more of
            your project's problems and use synthetic biology tools and/or
            experimental techniques to generate expected results.
          </p>
          <p>
            When you have completed the cycle once, think about and document
            what changes in design you would make for the next iteration(s) of
            the cycle.
          </p>
          <p>
            For example, you can design and build a new Part, measure its
            performance, document whether it worked or not, and propose how the
            results would inform the next design or steps (documentation must be
            on the Part's Pages on the Registry).
          </p>
          <p>
            Visit the{" "}
            <a
              href="https://technology.igem.org/engineering"
              target="_blank"
              rel="noreferrer"
            >
              Engineering pages
            </a>{" "}
            for additional guidance on engineering success.
          </p>
        </div>
      </section>

      <section id="dummy" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead">Whole-Genome BLAST Analysis Against the Target Aldehyde Gene</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>

      <section id="dummy2" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead2">Aldehyde Dehydrogenase Specificity Analysis</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>
      <section id="dummy3" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead3">Identification of Upstream and Downstream Homology Arms</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>
       <section id="dummy4" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead4">Construction of the Insert DNA</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
                <ul>
                  <li>
                    In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi
                  </li>
                  <li>
                    In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi
                  </li>
                  <li>
                    In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi
                    <ul>
                      <li>
                        In iaculis auctor est at malesuada. 
                      </li>
                      <li>
                        Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi
                      </li>
                      <li>
                        Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi
                      </li>
                    </ul>
                  </li>
                </ul>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>
      <section id="dummy5" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead5">Dummy Header 5</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>
      <section id="dummy6" className="row mt-4">
              <div className="col">
                <h2 id="dummyhead6">Identification of Upstream and Downstream Homology Arms</h2>
                <hr />
                <p>
                  this is all just an elaborate test to see if my page works beyond the table of contents.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit, lectus ac semper porttitor, 
                  tortor felis rutrum urna, vitae pretium libero dolor eget mi. Praesent arcu sem, molestie vitae 
                  purus eu, placerat molestie ligula. Phasellus lorem est, ultrices at mauris eget, pretium condimentum 
                  urna. Nullam quis augue aliquet, tempus felis ut, maximus sapien. Nam varius est eu diam hendrerit, 
                  sed porta ex sagittis. In ullamcorper risus sed blandit condimentum. Aenean luctus turpis non urna 
                  feugiat placerat. Donec ultrices convallis purus elementum condimentum. Integer tempus enim nec est 
                  iaculis viverra. Nullam ut accumsan mauris, et lacinia leo. Morbi imperdiet massa in eleifend mattis. 
                  Nam ullamcorper faucibus justo, id finibus lorem ullamcorper sed. Vivamus aliquam purus ut magna 
                  malesuada luctus. In iaculis auctor est at malesuada. Ut nulla ante, consectetur vitae dolor 
                  malesuada, sollicitudin ultricies nisi.
                </p>
              </div>
      </section>
    </div>
  </div>
);
}
