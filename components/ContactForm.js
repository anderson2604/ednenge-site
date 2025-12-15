import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: '',
  });

  const [status, setStatus] = useState(null);

  function formatPhone(value) {
    value = value.replace(/\D/g, '');

    if (value.length <= 10) {
      return value
        .replace(/^(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    }

    return value
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'whatsapp') {
      setForm({ ...form, whatsapp: formatPhone(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', whatsapp: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
      <input
        name="name"
        placeholder="Nome completo"
        value={form.name}
        onChange={handleChange}
        required
        className="border p-2 w-full mb-3"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
        className="border p-2 w-full mb-3"
      />

      <input
        name="whatsapp"
        placeholder="Telefone / WhatsApp"
        value={form.whatsapp}
        onChange={handleChange}
        maxLength={15}
        required
        className="border p-2 w-full mb-3"
      />

      <textarea
        name="message"
        placeholder="Mensagem"
        value={form.message}
        onChange={handleChange}
        required
        className="border p-2 w-full h-32 mb-4"
      />

      <button type="submit" className="bg-primary text-white px-4 py-2 rounded">
        Enviar
      </button>

      {status === 'success' && (
        <p className="text-green-600 mt-2">Mensagem enviada com sucesso!</p>
      )}
      {status === 'error' && (
        <p className="text-red-600 mt-2">Erro ao enviar mensagem.</p>
      )}
    </form>
  );
}
