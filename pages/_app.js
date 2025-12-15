import '../styles/globals.css'
import Head from 'next/head'
import Layout from '../components/Layout'

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>EdnEngE - Engenharia Elétrica</title>
        <meta name="description" content="Instalação de quadros elétricos, SPDA, aterramento e adequação NR-10." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  )
}