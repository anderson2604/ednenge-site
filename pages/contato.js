import ContactForm from '../components/ContactForm'

export default function Contato(){
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold text-primary">Fale Conosco</h1>
      <p className="mt-2 text-gray-700">Solicite um orçamento ou tire dúvidas técnicas.</p>

      <div className="mt-6">
        <ContactForm />
      </div>
    </div>
  )
}