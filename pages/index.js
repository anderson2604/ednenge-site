import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import ContactForm from '../components/ContactForm'

export default function Home(){
  return (
    <div>
      <Hero />

      <section id="servicos" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primary">Nossos Serviços</h2>
        <p className="text-gray-600 mt-2">Soluções completas em proteção e infraestrutura elétrica.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <ServiceCard icon="⚡" title="Instalação e Manutenção de SPDA" desc="Projeto, instalação e manutenção de para-raios conforme NBR 5419." />
          <ServiceCard icon="🛠️" title="Aterramento elétrico" desc="Aterramento e equipotencialização para segurança de pessoas e equipamentos." />
          <ServiceCard icon="📋" title="Adequação NR-10" desc="Laudos, levantamento e adequação completa conforme NR-10 e normas complementares." />
          <ServiceCard icon="🔩" title="Montagem de Quadros" desc="Montagem, testes e entrega de quadros elétricos industriais e comerciais." />
          <ServiceCard icon="📐" title="Projetos Elétricos" desc="Projetos executivos com ART e documentação técnica completa." />
          <ServiceCard icon="✅" title="Laudos e Testes" desc="Medições, relatório e emissão de laudos técnicos." />
        </div>
      </section>

      <section id="sobre" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primary">Sobre a EdnEngE</h2>
          <p className="mt-4 text-gray-700">Com experientes engenheiros eletricistas, oferecemos serviços técnicos, laudos e projetos com foco em segurança elétrica e conformidade normativa. Atendemos indústrias, condomínios, comércios e obras corporativas.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded shadow">
              <div className="text-3xl">10+</div>
              <div className="text-sm text-gray-600">anos de experiência</div>
            </div>
            <div className="p-4 bg-white rounded shadow">
              <div className="text-3xl">ART</div>
              <div className="text-sm text-gray-600">Projetos e laudos com responsabilidade técnica</div>
            </div>
            <div className="p-4 bg-white rounded shadow">
              <div className="text-3xl">Clientes</div>
              <div className="text-sm text-gray-600">Indústrias, condomínios e empresas</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primary">Contato</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-700">Preencha o formulário e nossa equipe responderá o mais rápido possível.</p>

            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold">Nossos dados</h3>
            
            <div>Email: ednengepaineis@gmail.com</div>
            <div className="mt-4">Atendemos em todo o território nacional mediante proposta.</div>
          </div>
        </div>
      </section>
    </div>
  )
}