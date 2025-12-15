export default function Footer(){
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <div className="font-bold text-lg">EdnEngE</div>
          <div className="text-sm mt-2">Instalação de quadros elétricos, SPDA, aterramento e adequação NR-10.</div>
        </div>
        <div className="text-sm">
          
          <div>Email: ednengepaineis@gmail.com</div>
          <div className="mt-4 text-xs">© {new Date().getFullYear()} EdnEngE. Todos os direitos reservados.</div>
        </div>
      </div>
    </footer>
  )
}