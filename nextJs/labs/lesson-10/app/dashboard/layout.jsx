export default function DashboardLayout({ children, activity }) {
  return <main><h1>Study dashboard</h1><div>{children}</div><aside>{activity}</aside></main>;
}
