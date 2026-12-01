import { useState } from "react";
import Card from "./Card";

const initialData = [
  { id: 1, title: "Students", value: 120, accent: "blue" },
  { id: 2, title: "Courses", value: 8, accent: "purple" },
  { id: 3, title: "Faculty", value: 25, accent: "green" },
  { id: 4, title: "Placements", value: 75, accent: "orange" }
];

export default function Content() {
  const [data] = useState(initialData);

  return (
    <main className="content">
      <div className="page-heading">
        <div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1></div>
        <span className="status">● All systems normal</span>
      </div>
      <p className="intro">A quick overview of the college's academic activity.</p>
      <section className="cards">
        {data.map((item) => <Card key={item.id} {...item} />)}
      </section>
      <section className="activity">
        <h2>Recent Activity</h2>
        <ul>
          <li><span>New student registrations</span><strong>Today</strong></li>
          <li><span>Semester course updates</span><strong>Yesterday</strong></li>
          <li><span>Placement report published</span><strong>2 days ago</strong></li>
        </ul>
      </section>
    </main>
  );
}
