import React, { useEffect, useState } from "react";

export default function Dashboard() {
  // ---------------- STATE ----------------
  const [stats, setStats] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH DATA (Dynamic) ----------------
  useEffect(() => {
    // Replace with your backend API later
    setTimeout(() => {
      setStats([
        { title: "Applications", value: 45, icon: "📄" },
        { title: "Interviews", value: 12, icon: "🎯" },
        { title: "Offers", value: 4, icon: "✅" },
        { title: "Rejected", value: 9, icon: "❌" },
      ]);

      setJobs([
        {
          company: "Google",
          role: "Frontend Developer",
          status: "Interview",
          date: "21 Mar 2026",
        },
        {
          company: "Amazon",
          role: "React Developer",
          status: "Applied",
          date: "19 Mar 2026",
        },
        {
          company: "Microsoft",
          role: "Software Engineer",
          status: "Offer",
          date: "17 Mar 2026",
        },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  // ---------------- STATUS COLOR ----------------
  const statusClass = (status) => {
    return status.toLowerCase();
  };

  if (loading) return <div className="loader">Loading Dashboard...</div>;

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>JobTracker</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Jobs</a>
          <a>Interviews</a>
          <a>Analytics</a>
          <a>Profile</a>
          <a>Logout</a>
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="content">
        {/* TOPBAR */}
        <header className="topbar">
          <h1>Dashboard Overview</h1>
          <div className="profile">👤 Sanika</div>
        </header>

        {/* STAT CARDS */}
        <section className="cards">
          {stats.map((item, i) => (
            <div key={i} className="card">
              <div className="card-icon">{item.icon}</div>
              <div>
                <p>{item.title}</p>
                <h3>{item.value}</h3>
              </div>
            </div>
          ))}
        </section>

        {/* JOB TABLE */}
        <section className="table-box">
          <h2>Recent Applications</h2>

          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job, index) => (
                <tr key={index}>
                  <td>{job.company}</td>
                  <td>{job.role}</td>
                  <td>
                    <span className={`status ${statusClass(job.status)}`}>
                      {job.status}
                    </span>
                  </td>
                  <td>{job.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* ---------------- CSS TEMPLATE ---------------- */}
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Segoe UI',sans-serif;
        }

        body{
          background:#f1f5f9;
        }

        .layout{
          display:flex;
          height:100vh;
        }

        /* SIDEBAR */
        .sidebar{
          width:250px;
          background:linear-gradient(180deg,#111827,#1f2937);
          color:white;
          padding:25px;
        }

        .sidebar h2{
          text-align:center;
          margin-bottom:35px;
        }

        .sidebar nav a{
          display:block;
          padding:12px;
          margin:8px 0;
          border-radius:8px;
          cursor:pointer;
          transition:.3s;
        }

        .sidebar nav a:hover,
        .sidebar .active{
          background:#2563eb;
        }

        /* CONTENT */
        .content{
          flex:1;
          padding:25px 35px;
          overflow:auto;
        }

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:25px;
        }

        .profile{
          background:white;
          padding:10px 15px;
          border-radius:10px;
          box-shadow:0 3px 8px rgba(0,0,0,0.1);
        }

        /* CARDS */
        .cards{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:20px;
          margin-bottom:30px;
        }

        .card{
          background:white;
          border-radius:14px;
          padding:20px;
          display:flex;
          align-items:center;
          gap:15px;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
          transition:.3s;
        }

        .card:hover{
          transform:translateY(-6px);
        }

        .card-icon{
          font-size:28px;
          background:#eff6ff;
          padding:12px;
          border-radius:10px;
        }

        .card p{
          color:#6b7280;
          font-size:14px;
        }

        .card h3{
          font-size:26px;
        }

        /* TABLE */
        .table-box{
          background:white;
          padding:20px;
          border-radius:14px;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
        }

        table{
          width:100%;
          border-collapse:collapse;
          margin-top:15px;
        }

        th, td{
          padding:14px;
          border-bottom:1px solid #eee;
          text-align:left;
        }

        th{
          background:#f8fafc;
        }

        tr:hover{
          background:#f9fafb;
        }

        /* STATUS BADGES */
        .status{
          padding:6px 12px;
          border-radius:20px;
          font-size:12px;
          color:white;
        }

        .applied{ background:#3b82f6; }
        .interview{ background:#f59e0b; }
        .offer{ background:#10b981; }
        .rejected{ background:#ef4444; }

        /* LOADER */
        .loader{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          font-size:22px;
          font-weight:bold;
        }

      `}</style>
    </div>
  );
}