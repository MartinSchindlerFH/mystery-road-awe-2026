import { Badge } from "./Badge";

type PresenceBadgeProps = {
  ownDisplayName?: string;
  participants?: Set<string>;
  connectionState?: string;
};

export function PresenceBadge({
  ownDisplayName,
  participants,
  connectionState,
}: PresenceBadgeProps) {
  return (
    <div>
      {ownDisplayName && participants ? (
        <div>
          <Badge label={ownDisplayName} tone={"reviewed"} />
          {(participants as Set<string>)
            .keys()
            .filter((x) => x !== ownDisplayName)
            .map((x) => (
              <Badge label={x} tone={"unreviewed"} key={x} />
            ))}
        </div>
      ) : (
        ""
      )}
      {connectionState ? <div>{connectionState}</div> : ""}
    </div>
  );
}
