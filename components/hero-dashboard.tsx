import {
  Activity,
  ArrowUpRight,
  Bell,
  Check,
  Globe,
  LayoutDashboard,
  Package,
  Search,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";

export function HeroDashboard() {
  return (
    <div
      className="hero-dashboard"
      role="img"
      aria-label="Kemisto pharmacy dashboard design preview: inventory, website visits, profile and recent sync activity. All figures are sample data."
    >
      <aside className="hero-dash-sidebar">
        <span className="hero-dash-mark">k.</span>
        {[LayoutDashboard, Package, Globe, ShieldCheck, Users, Settings2].map(
          (Icon, index) => (
            <span className={index === 0 ? "active" : ""} key={index}>
              <Icon size={19} />
            </span>
          ),
        )}
      </aside>
      <div className="hero-dash-workspace">
        <div className="hero-dash-nav">
          <strong>LifeCare Pharmacy</strong>
          <span>
            <Search size={13} /> Search medicines
          </span>
          <Bell size={17} />
          <i>LP</i>
        </div>
        <div className="hero-dash-title">
          <div>
            <small>Your pharmacy, at a glance</small>
            <h3>Good morning, LifeCare.</h3>
          </div>
          <span>
            <Check size={12} /> Website published
          </span>
        </div>
        <div className="hero-dash-stats">
          <div>
            <Package size={19} />
            <span>Total medicines</span>
            <b>2,458</b>
            <small>Sample inventory</small>
          </div>
          <div>
            <Activity size={19} />
            <span>In stock</span>
            <b>2,312</b>
            <small>Availability published</small>
          </div>
          <div>
            <Globe size={19} />
            <span>Website visits</span>
            <b>248</b>
            <small>Illustrative · Last 7 days</small>
          </div>
        </div>
        <div className="hero-dash-charts">
          <div className="hero-dash-chart">
            <div>
              <strong>Website activity</strong>
              <span>This week</span>
            </div>
            <svg viewBox="0 0 420 180" aria-hidden="true">
              <path
                d="M0 30H420M0 75H420M0 120H420M0 165H420"
                fill="none"
                stroke="#e9eaf5"
              />
              <path
                d="M0 145 45 120 90 131 135 79 180 102 225 53 270 67 315 25 360 48 420 12"
                fill="none"
                stroke="#3d43d6"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M0 165 45 153 90 133 135 141 180 108 225 128 270 84 315 97 360 57 420 72"
                fill="none"
                stroke="#11b9da"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            <div className="hero-dash-days">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          <div className="hero-dash-profile">
            <strong>Pharmacy profile</strong>
            <div className="hero-dash-ring">
              <b>3/3</b>
            </div>
            <span>Information added</span>
            <small>Licence · Pharmacist · Contact</small>
          </div>
        </div>
        <div className="hero-dash-activity">
          <span className="hero-dash-sync">
            <Check size={17} />
          </span>
          <div>
            <b>Inventory synchronisation completed</b>
            <small>2,458 sample medicine records · Today, 10:42 AM</small>
          </div>
          <ArrowUpRight size={18} />
        </div>
        <div className="hero-dash-disclaimer">
          Kemisto dashboard preview / Demonstration data
        </div>
      </div>
    </div>
  );
}
