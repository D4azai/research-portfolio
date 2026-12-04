import type { TeachingActivity as TeachingActivityData } from "@/content/teaching";

export function TeachingActivity({
  activity,
}: {
  activity: TeachingActivityData;
}) {
  return (
    <article className="teaching-activity">
      <div className="teaching-activity__number">{activity.number}</div>
      <div>
        <p className="teaching-activity__label">{activity.label}</p>
        <h2>{activity.title}</h2>
        <p className="teaching-activity__introduction">
          {activity.introduction}
        </p>
        <ul>
          {activity.practices.map((practice) => (
            <li key={practice}>{practice}</li>
          ))}
        </ul>
        <p className="teaching-activity__closing">{activity.closing}</p>
      </div>
    </article>
  );
}
