import { ResponsiveImage } from "../components/ResponsiveImage";

export function ProfileSection() {
  return (
    <section
      className="viewport-section profile-section"
      id="profile"
      aria-labelledby="profile-title"
    >
      <div className="section-topline dark">
        <span>PROFILE</span>
      </div>
      <div className="profile-grid">
        <div className="profile-name">
          <h2 id="profile-title">つつみん</h2>
          <strong>TSUTSUMIN</strong>
        </div>
        <figure className="profile-portrait">
          <ResponsiveImage
            src="/images/icon_github.webp"
            width={400}
            height={400}
            widths={[128, 256, 400]}
            sizes="(max-width: 760px) 74vw, 24vw"
            alt="つつみんのプロフィールアイコン"
          />
        </figure>
        <div className="profile-statement">
          <span>ABOUT ME</span>
          <p>
            東京の情報系学部に所属する大学生（INIAD 9th）。
            <br />
            Web技術を中心に触れていますが、パソコン系は大体なんでも好きです。
            <br />
            身近な課題を仕組みで解決することに興味があります。
          </p>
          <dl>
            <div>
              <dt>BASED IN</dt>
              <dd>TOKYO</dd>
            </div>
            <div>
              <dt>SCHOOL</dt>
              <dd>INIAD 9th</dd>
            </div>
            <div>
              <dt>INTEREST</dt>
              <dd>FRONTEND / BACKEND / WEB</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
