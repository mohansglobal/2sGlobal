import { Icon } from "@/components/ui/Icon";
import { MISSION_VISION_CARDS } from "@/data/site-content";

/**
 * Compact 2-column Mission and Vision statements section.
 */
export function MissionVisionSection() {
  return (
    <section className="py-xxl border-b border-hairline bg-canvas">
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {MISSION_VISION_CARDS.map((card) => (
            <article
              key={card.title}
              className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col gap-base"
            >
              <div className="flex items-center justify-between gap-sm">
                <h2 className="font-display text-display-sm text-ink">{card.title}</h2>
                <Icon name={card.icon} className="text-[20px] text-primary" />
              </div>

              <ul className="flex flex-col gap-sm">
                {card.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-sm font-body text-body-sm text-body"
                  >
                    <Icon name="check_circle" className="text-[18px] text-primary mt-xxs" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
