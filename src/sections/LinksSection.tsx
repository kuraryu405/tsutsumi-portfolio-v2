import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { socialLinks } from "../data/portfolio";

export function LinksSection() {
  return (
    <section
      className="viewport-section links-section"
      id="links"
      aria-labelledby="links-title"
    >
      <div className="section-topline dark">
        <span>LINKS</span>
      </div>
      <div className="links-heading">
        <h2 id="links-title">リンク</h2>
      </div>
      <div className="social-rows">
        {socialLinks.map((link) => (
          <a href={link.href} target="_blank" rel="noreferrer" key={link.title}>
            <ResponsiveImage
              src={link.image}
              width={link.imageWidth}
              height={link.imageHeight}
              widths={link.imageWidths}
              sizes="54px"
              alt=""
            />
            <strong>{link.title}</strong>
            <small>{link.handle}</small>
            <ArrowUpRight size={42} weight="bold" />
          </a>
        ))}
      </div>
      <div className="links-footer">
        <p>© 2026 TSUTSUMIN</p>
        <a href="#intro">
          トップへ戻る <ArrowDown className="upside" size={15} />
        </a>
      </div>
    </section>
  );
}
