import { CalendarDays, CookingPot, ScanBarcode, ShoppingCart } from "lucide-react";
import { Stage } from "@/components/story/Stage";

const icons = [ScanBarcode, CookingPot, CalendarDays, ShoppingCart];

/** What happens, in order, for things that have no picture */
export function Chain({ items }: { items: string[] }) {
  return (
    <Stage backdrop="dark">
      <ol className="chain">
        {items.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <li key={item}>
              <span className="chain-icon">
                <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-semibold leading-snug">{item}</span>
            </li>
          );
        })}
      </ol>
    </Stage>
  );
}

/** The icons on their own, for a small preview */
export function ChainIcons() {
  return (
    <span className="stage-dark absolute inset-0 flex flex-wrap place-content-center gap-3">
      {icons.map((Icon, index) => (
        <span key={index} className="chain-icon">
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
        </span>
      ))}
    </span>
  );
}
