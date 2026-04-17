import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ['Engagement Dashboard', 'ROI Dashboard'];

  return (
    <>
      <Header />
      <Sidebar />
      <div className="changing-body">
        <ul className="dash-tabs">
          {tabs.map((tab, index) => (
            <li 
              key={index} 
              className={activeTab === index ? 'active' : ''}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </li>
          ))}
        </ul>

        {/* Engagement Dashboard Content */}
        {activeTab === 0 && (
          <div className="dashboard">
            <div className="info-section">
              <div className="left-side">
                <div className="intro">
                  <h2>Engagement Dashboard</h2>
                  <p>Last refreshed 14 days ago. Refresh this dashboard to see the latest data.</p>
                </div>
                <div className="viewing-person">
                  <p>As of <span className="viewerDate-time">24-Mar-2026, 12:40 pm</span> Viewing as <span className="viewer-name">Akash Hirve</span></p>
                </div>
              </div>
              <ul className="right-side">
                <li><a href="void:(0);"><img src="/img/dash-1.png" alt="" /></a></li>
                <li><a href="void:(0);"><img src="/img/dash-2.png" alt="" /></a></li>
                <li><a href="void:(0);"><img src="/img/dash-3.png" alt="" /></a></li>
              </ul>
            </div>
            <div className="info-data">
              <ul className="num-data">
                <li>
                  <p>Total Number of Community Group</p>
                  <span className="numbers">16</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
                <li>
                  <p>Total No of Community Engagement</p>
                  <span className="numbers">10</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
                <li>
                  <p>Total Number of Candidate</p>
                  <span className="numbers">07</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
                <li>
                  <p>Total Number of Referral</p>
                  <span className="numbers">16</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
                <li>
                  <p>Total Number of Hospitals</p>
                  <span className="numbers">10</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
                <li>
                  <p>Total Number of Persons</p>
                  <span className="numbers">245</span>
                  <span className="query"><img src="/img/query.png" alt="" /></span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* ROI Dashboard Content (Community Engagement Outcomes Dashboard) */}
        {activeTab === 1 && (
          <div className="dashboard">
            <div className="info-section">
              <div className="left-side">
                <div className="intro">
                  <h2>Community Engagement Outcomes Dashboard</h2>
                  <p>Last refreshed 14 days ago. Refresh this dashboard to see the latest data.</p>
                </div>
                <div className="viewing-person">
                  <p>As of <span className="viewerDate-time">24-Mar-2026, 12:40 pm</span> Viewing as <span className="viewer-name">Akash Hirve</span></p>
                </div>
              </div>
              <ul className="right-side">
                <li><a href="void:(0);"><img src="/img/dash-1.png" alt="" /></a></li>
                <li><a href="void:(0);"><img src="/img/dash-2.png" alt="" /></a></li>
                <li><a href="void:(0);"><img src="/img/dash-3.png" alt="" /></a></li>
              </ul>
            </div>
            <div className="outcomes">
              <h3>Total Outcomes</h3>
              <div className="outcomes-table">
                <table cellPadding="0" cellSpacing="0">
                  <thead>
                    <tr>
                      <th>Community Engagement: Engagement ID</th>
                      <th>Number of Referrals</th>
                      <th>Screened</th>
                      <th>Total Enrolled</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                      <td><input type="text" /></td>
                    </tr>
                    {[...Array(14)].map((_, i) => (
                      <tr key={i}>
                        <td>CE-2026-0014</td>
                        <td>22</td>
                        <td>20</td>
                        <td>18</td>
                        <td>19</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DashboardPage;
