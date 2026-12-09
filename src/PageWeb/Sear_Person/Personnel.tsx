
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Chacktoken } from '../Login/axiosss';
import './Personnel.css';

function Personnel() {
  const [items, setItems] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [selectedSalary, setSelectedSalary] = useState("");

  const provinces = [
    "Bangkok", "Kanchanaburi", "Khon Kaen", "Chanthaburi", "Chachoengsao",
    "Chonburi", "Chiang Rai", "Chiang Mai", "Nakhon Pathom", "Nakhon Ratchasima",
    "Nakhon Si Thammarat", "Nonthaburi", "Pathum Thani", "Prachuap Khiri Khan",
    "Phra Nakhon Si Ayutthaya", "Phuket", "Rayong", "Samut Prakan",
    "Samut Sakhon", "Surat Thani"
  ];

  const positions = [
    "Backend Developer",
    "Business Analyst",
    "Cloud Engineer",
    "Cybersecurity Engineer",
    "Data Analyst",
    "Data Engineer",
    "Database Administrator",
    "DevOps Engineer",
    "Frontend Developer",
    "Full Stack Developer",
    "IT Support",
    "Mobile Developer",
    "Network Engineer",
    "QA Engineer",
    "Software Architect",
    "Software Engineer",
    "System Analyst",
    "System Administrator",
    "UI/UX Designer",
    "Web Developer"
  ];

 useEffect(() => {
    fetch('http://localhost:80/Showdatausers')
        .then((res) => res.json())
        .then((data) => setItems(data));
}, []);

const filteredItems = items.filter((item) => {
    const matchProvince = !selectedProvince || item.address?.includes(selectedProvince);
    const matchPosition = !selectedPosition || item.jobName?.includes(selectedPosition);

    return matchProvince && matchPosition;
}).sort((a, b) => {
    const salaryA = Number(String(a.salary).replace(/,/g, '').replace(/[^\d.-]/g, '')) || 0;
    const salaryB = Number(String(b.salary).replace(/,/g, '').replace(/[^\d.-]/g, '')) || 0;

    if (selectedSalary === "low") {
        return salaryA - salaryB;
    }

    if (selectedSalary === "high") {
        return salaryB - salaryA;
    }

    return items.indexOf(a) - items.indexOf(b);
});

  return (
    <>
      <div className="jobs-header-wrapper"></div>
      <div className="jobs-main-wrapper">
        <section className="jobs-main">
          <aside className="jobs-sidebar">
            <div className="jobs-filter-header">
              <h2>ค้นหาตำแหน่งงาน</h2>
              <p>เลือกพื้นที่ ตำแหน่ง และเงินเดือนที่คุณต้องการ</p>
            </div>

            <div className="jobs-filter-content">
              <label> Province</label>
              <select value={selectedProvince} onChange={(e) => setSelectedProvince(e.target.value)}className="jobs-district-select">
                <option value="">All Provinces</option>
                {provinces.map((province) => (
                 <option key={province} value={province}>{province}</option>
                ))}
              </select>

              <label> Position</label>
              <select value={selectedPosition} onChange={(e) => setSelectedPosition(e.target.value)} className="jobs-district-select">
                <option value="">All Positions</option>
                {positions.map((position) => (
                  <option key={position} value={position}>{position}</option>
                ))}
              </select>

              <label> Salary</label>
              <select value={selectedSalary} onChange={(e) => setSelectedSalary(e.target.value)} className="jobs-district-select" >
                <option value="">Default</option>
                <option value="low">Lowest to Highest</option>
                <option value="high">Highest to Lowest</option>
              </select>
            </div>
          </aside>

          <div className="jobs-list">
            {filteredItems.map((item, index) => (
              <div className="job-card" key={index}>
                <div className="job-card-body">
                  <Link to={`/Personnel/ShowCv/${item.public_id}`}>
                    <h3>{item?.jobName}</h3>
                  </Link>
                  <p className="job-meta">Compass Corp &nbsp;•&nbsp; Bangkok (Remote friendly)</p>
                  <div className="job-tags">
                    <span className="tag">{item.address}</span>
                    <span className="tag">{item.salary}</span>
                    <span className="tag">{item.jobSkill}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Personnel;
