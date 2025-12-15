export default function Hero(){
  return (
    <section className="bg-[url('/hero-bg.jpg')] bg-cover bg-center">
      <div className="max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">Instalação de Quadros Elétricos e SPDA com Segurança e Norma Técnica</h1>
          <p className="mt-4 text-gray-700">Projetos, instalações e laudos – com engenheiros qualificados e conformidade com NR‑10 e NBRs aplicáveis.</p>

          <div className="mt-6 flex gap-4">
            <a href="#contato" className="px-5 py-3 rounded-md bg-accent text-white">Solicitar Orçamento</a>
            <a href="#servicos" className="px-5 py-3 rounded-md border">Nossos Serviços</a>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            
            <p className="text-sm mt-2">Projetamos, montamos e entregamos quadros elétricos 
              (QGBT, QDC, CCM, painéis de automação) e sistemas completos de proteção contra descargas 
              atmosféricas (SPDA/para-raios) com laudo NR-10 e ART inclusos.
              Evite curtos-circuitos, incêndios, choques elétricos e multas do Ministério do Trabalho. 
              Energia segura, confiável e dentro da norma para indústrias, comércios, 
              condomínios e galpões em todo o Brasil.</p>
              
            <div className="mt-4">
              <h3 className="font-semibold">Solicite um orçamento</h3>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}