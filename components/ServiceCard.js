export default function ServiceCard({ title, desc, icon }){
  return (
    <div className="border rounded-lg p-6 hover:shadow-md transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  )
}