import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, CategoryScale, LinearScale, BarElement } from 'chart.js'
import './App.css'

ChartJS.register(ArcElement, Tooltip, CategoryScale, LinearScale, BarElement)

const data = [
  { name: '박종혁', email: 'dongom910@gmail.com', submitted: true },
  { name: '김민준', email: 'dongom@naver.com', submitted: true },
  { name: '이서연', email: 'bob@coachbob.kr', submitted: false },
  { name: '김경숙', email: 'pearl.kim@thepainters.vc', submitted: false },
  { name: '김태훈', email: 'paul@thepainters.vc', submitted: true },
  { name: '김민아', email: 'mkim@thepainters.vc', submitted: false },
]

const done = data.filter(d => d.submitted).length
const pending = data.length - done
const internal = data.filter(d => d.email.includes('thepainters.vc'))
const external = data.filter(d => !d.email.includes('thepainters.vc'))

export default function App() {
  return (
    <div className="container">
      <h1>제출 현황 대쉬보드</h1>

      <div className="metric-grid">
        <div className="metric-card">
          <div className="label">전체 인원</div>
          <div className="value">{data.length}</div>
        </div>
        <div className="metric-card">
          <div className="label">제출 완료</div>
          <div className="value done">{done}</div>
        </div>
        <div className="metric-card">
          <div className="label">미제출</div>
          <div className="value pending">{pending}</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">제출 비율</div>
          <div className="legend">
            <span><span className="dot" style={{background:'#1D9E75'}} />제출 완료 {Math.round(done/data.length*100)}%</span>
            <span><span className="dot" style={{background:'#D85A30'}} />미제출 {Math.round(pending/data.length*100)}%</span>
          </div>
          <div className="chart-wrap">
            <Doughnut
              data={{ labels: ['제출 완료', '미제출'], datasets: [{ data: [done, pending], backgroundColor: ['#1D9E75', '#D85A30'], borderWidth: 0 }] }}
              options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }}
            />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-title">팀별 현황</div>
          <div className="legend">
            <span><span className="dot" style={{background:'#1D9E75'}} />제출 완료</span>
            <span><span className="dot" style={{background:'#D85A30'}} />미제출</span>
          </div>
          <div className="chart-wrap">
            <Bar
              data={{
                labels: ['thepainters.vc', '외부'],
                datasets: [
                  { label: '제출 완료', data: [internal.filter(d=>d.submitted).length, external.filter(d=>d.submitted).length], backgroundColor: '#1D9E75', borderRadius: 4 },
                  { label: '미제출', data: [internal.filter(d=>!d.submitted).length, external.filter(d=>!d.submitted).length], backgroundColor: '#D85A30', borderRadius: 4 },
                ]
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { stacked: true, grid: { display: false } },
                  y: { stacked: true, ticks: { stepSize: 1 } }
                }
              }}
            />
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">제출 현황 목록</div>
        <table>
          <thead>
            <tr>
              <th>이름</th>
              <th>이메일</th>
              <th>제출 여부</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td>{row.name}</td>
                <td className="muted">{row.email}</td>
                <td><span className={`badge ${row.submitted ? 'done' : 'pending'}`}>{row.submitted ? '완료' : '미제출'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
