import type { CSSProperties } from "react";
import { CampsSlideOver } from "./components/CampsSlideOver";
import { ContactForm } from "./components/ContactForm";
import { Reveal } from "./components/Reveal";
import { VideoPlayButton } from "./components/VideoPlayButton";
import {
  EXTRA_VIDEOS,
  FAQ_ITEMS,
  GALLERY_FRAMES,
  PLAYER,
  SEASON_HISTORY,
  SNAPSHOT_STATS,
  TEAMS_TIMELINE,
} from "./data/player";

export default function HomePage() {
  return (
      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <p className="eyebrow">
                {PLAYER.position} · #{PLAYER.number} · 2026 season
              </p>
              <h1 className="hero-title">
              <span className="line">
                <span style={{ "--i": 0 } as CSSProperties}>Landon</span>
              </span>
                <span className="line">
                <span style={{ "--i": 1 } as CSSProperties}>Reis</span>
              </span>
              </h1>
              <p className="hero-lead">
                2009-born defenseman. Smart in the D-zone, dangerous from the point. Plays with tight gaps, makes a clean first pass out of trouble, and gets pucks through from the blue line. Seeking junior or college hockey opportunities for the 2027–28 season
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#highlights">
                  Watch highlights
                </a>
                <a className="button button-secondary" href="#profile">
                  View player profile
                </a>
              </div>
            </div>

            <div className="collage" aria-label="Photographs of Landon Reis">
              <figure
                  className="collage-photo collage-a frame"
                  style={{ "--ratio": "4 / 5" } as CSSProperties}
              >
                <div
                    className="placeholder"
                    role="img"
                    aria-label="Placeholder: Landon Reis skating with the puck, action photograph"
                >
                  <span>Action photo</span>
                </div>
              </figure>
              <figure
                  className="collage-photo collage-b frame"
                  style={{ "--ratio": "1 / 1" } as CSSProperties}
              >
                <div
                    className="placeholder placeholder-alt"
                    role="img"
                    aria-label="Placeholder: Landon Reis portrait in uniform"
                >
                  <span>Portrait</span>
                </div>
              </figure>
              <figure
                  className="collage-photo collage-c frame"
                  style={{ "--ratio": "3 / 2" } as CSSProperties}
              >
                <div
                    className="placeholder placeholder-dark"
                    role="img"
                    aria-label="Placeholder: Landon Reis shooting, arena lighting"
                >
                  <span>Shot</span>
                </div>
              </figure>
              <div className="sticker" aria-hidden="true">
                <span className="sticker-num">{PLAYER.number}</span>
                <span className="sticker-label">{PLAYER.position}</span>
              </div>
              <p className="collage-caption">Game action, 2027 season</p>
            </div>
          </div>
        </section>

        <section className="section" id="snapshot">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Performance snapshot</p>
              <h2>Current season</h2>
              <p className="section-note">
                Verified statistics for the 2027 season.
                name the league and season.
              </p>
            </Reveal>
            <dl className="stat-strip">
              {SNAPSHOT_STATS.map((stat, idx) => (
                  <Reveal key={stat.label} index={idx}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="section section-tint" id="profile">
          <div className="container split">
            <Reveal className="split-text">
              <p className="eyebrow">Player information</p>
              <h2>Profile</h2>
              <p>
                Landon plays defense and has a strong ability to play the point and quarterback the power play.
                Developed through the Blaine High School Varsity Hockey Team with a strong emphasis on
                skating, reads in the defensive zone, and transition play. Goals
                for the next level: earn consistent minutes on special teams and
                grow into a two-way leader on the ice.
              </p>
              <p>
                Coaches are welcome to request full-game footage or a video call
                at any time.
              </p>
            </Reveal>
            <Reveal index={1}>
              <dl className="facts">
                <div>
                  <dt>Full name</dt>
                  <dd>{PLAYER.name}</dd>
                </div>
                <div>
                  <dt>Birth year</dt>
                  <dd>{PLAYER.birthYear}</dd>
                </div>
                <div>
                  <dt>Position</dt>
                  <dd>{PLAYER.position}</dd>
                </div>
                <div>
                  <dt>Shoots</dt>
                  <dd>{PLAYER.shoots}</dd>
                </div>
                <div>
                  <dt>Height</dt>
                  <dd>{PLAYER.height}</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd>{PLAYER.weight}</dd>
                </div>
                <div>
                  <dt>Current team</dt>
                  <dd>{PLAYER.currentTeam}</dd>
                </div>
                <div>
                  <dt>League</dt>
                  <dd>{PLAYER.league}</dd>
                </div>
                <div>
                  <dt>Jersey number</dt>
                  <dd>{PLAYER.number}</dd>
                </div>
                <div>
                  <dt>Graduation year</dt>
                  <dd>{PLAYER.graduationYear}</dd>
                </div>
                <div>
                  <dt>Recruiting status</dt>
                  <dd>{PLAYER.recruitingStatus}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        <section className="section" id="stats">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Statistics</p>
              <h2>Season history</h2>
              <p className="section-note">
                Regular season, playoffs, and tournaments are listed separately.
                Source links are placeholders.
              </p>
            </Reveal>
            <Reveal className="table-wrap">
              <table className="stats-table">
                <caption className="visually-hidden">
                  Season-by-season statistics for Landon Reis
                </caption>
                <thead>
                <tr>
                  <th scope="col">Season</th>
                  <th scope="col">Team</th>
                  <th scope="col">League</th>
                  <th scope="col">Type</th>
                  <th scope="col" className="num">
                    GP
                  </th>
                  <th scope="col" className="num">
                    G
                  </th>
                  <th scope="col" className="num">
                    A
                  </th>
                  <th scope="col" className="num">
                    PTS
                  </th>
                  <th scope="col" className="num">
                    PPG
                  </th>
                  <th scope="col" className="num">
                    PIM
                  </th>
                  <th scope="col" className="num">
                    GWG
                  </th>
                  <th scope="col">Source</th>
                </tr>
                </thead>
                <tbody>
                {SEASON_HISTORY.map((row) => (
                    <tr key={`${row.season}-${row.type}`}>
                      <td>{row.season}</td>
                      <td>{row.team}</td>
                      <td>{row.league}</td>
                      <td>{row.type}</td>
                      <td className="num">{row.gp}</td>
                      <td className="num">{row.g}</td>
                      <td className="num">{row.a}</td>
                      <td className="num">{row.pts}</td>
                      <td className="num">{row.ppg}</td>
                      <td className="num">{row.pim}</td>
                      <td className="num">{row.gwg}</td>
                      <td>
                        <a href={row.sourceHref} rel="noopener">
                          {row.sourceLabel}
                        </a>
                      </td>
                    </tr>
                ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>

        <section className="section section-dark" id="highlights">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Highlight Videos</p>
              <h2>Watch</h2>
            </Reveal>
            <Reveal className="video-feature">
              <div
                  className="video-frame frame"
                  style={{ "--ratio": "16 / 9" } as CSSProperties}
              >
                <div
                    className="placeholder placeholder-dark"
                    role="img"
                    aria-label="Placeholder: featured highlight reel thumbnail"
                >
                  <span>Featured reel · 3:12</span>
                </div>
                <VideoPlayButton
                    videoSrc="https://www.youtube.com/embed/placeholder"
                    label="Play featured highlight reel (external video)"
                />
              </div>
              <div className="video-meta">
                <h3>2026 season highlight reel</h3>
                <p>
                  Skating, offensive zone play, and defensive reads. Season
                  2027–28 · Blaine High School Varsity Hockey Team.
                </p>
              </div>
            </Reveal>
            <ul className="video-list" role="list">
              {EXTRA_VIDEOS.map((video, idx) => (
                  <Reveal key={video.title} as="li" index={idx}>
                    <a className="video-card" href={video.href}>
                  <span
                      className="frame"
                      style={{ "--ratio": "16 / 9" } as CSSProperties}
                  >
                    <span
                        className={`placeholder ${
                            video.variant === "alt"
                                ? "placeholder-alt"
                                : video.variant === "dark"
                                    ? "placeholder-dark"
                                    : ""
                        }`.trim()}
                        role="img"
                        aria-label={`Placeholder thumbnail: ${video.title}`}
                    >
                      <span>{video.label}</span>
                    </span>
                  </span>
                      <span className="video-card-title">{video.title}</span>
                      <span className="video-card-sub">{video.subtitle}</span>
                    </a>
                  </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="teams">
          <div className="container split split-reverse">
            <Reveal className="split-text">
              <p className="eyebrow">Hockey journey</p>
              <h2>Teams</h2>
              <p>
                Blaine High School hockey from JV to varsity.
              </p>
              <CampsSlideOver />
            </Reveal>
            <Reveal index={1}>
              <ol className="timeline">
                {TEAMS_TIMELINE.map((entry) => (
                    <li key={`${entry.year}-${entry.team}`}>
                      <span className="timeline-year">{entry.year}</span>
                      <div>
                        <strong>{entry.team}</strong>
                        <span>{entry.summary}</span>
                      </div>
                    </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className="section section-tint" id="gallery">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Photography</p>
              <h2>Gallery</h2>
            </Reveal>
          </div>
          <div
              className="filmstrip"
              tabIndex={0}
              aria-label="Photo gallery, scroll horizontally"
          >
            {GALLERY_FRAMES.map((frame) => (
                <figure
                    key={frame.label}
                    className="filmstrip-item frame"
                    style={{ "--ratio": frame.ratio } as CSSProperties}
                >
                  <div
                      className={`placeholder ${
                          frame.variant === "alt"
                              ? "placeholder-alt"
                              : frame.variant === "dark"
                                  ? "placeholder-dark"
                                  : ""
                      }`.trim()}
                      role="img"
                      aria-label={frame.alt}
                  >
                    <span>{frame.label}</span>
                  </div>
                </figure>
            ))}
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container split">
            <Reveal className="split-text">
              <p className="eyebrow">Questions</p>
              <h2>FAQ</h2>
              <p>
                Quick answers for scouts and coaches. Full detail is in the
                profile and statistics sections.
              </p>
            </Reveal>
            <Reveal className="faq" index={1}>
              {FAQ_ITEMS.map((item) => (
                  <details
                      key={item.question}
                      className="faq-item"
                      name="faq"
                      open={item.defaultOpen || undefined}
                  >
                    <summary>
                      {item.question}
                      <svg
                          className="faq-icon"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                          focusable="false"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </details>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section section-dark" id="contact">
          <div className="container split">
            <Reveal className="split-text">
              <p className="eyebrow">Recruiting contact</p>
              <h2>Get in touch</h2>
              <p>
                Coaches and scouts can reach Landon through the form. For minor
                athletes, messages are routed to a parent or guardian before any
                reply.
              </p>
            </Reveal>
            <Reveal index={1}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
  );
}
