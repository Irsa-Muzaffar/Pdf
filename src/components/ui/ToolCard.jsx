import { Link } from 'react-router-dom'

export default function ToolCard({ title, desc, icon: Icon, link, color = 'bg-brand-600' }) {
  return (
    <Link
      to={link}
      className="tool-card bg-white rounded-2xl p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 border border-gray-100"
    >
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className="text-white" size={24} />
      </div>
      <div>
        <h3 className="font-display font-bold text-lg text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500 mt-0.5">{desc}</p>
      </div>
      <span className="text-brand-600 text-sm font-semibold mt-auto">Use Tool →</span>
    </Link>
  )
}
