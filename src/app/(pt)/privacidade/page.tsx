import type { Metadata } from 'next'
import Link from 'next/link'

const heading = 'font-[family-name:var(--font-space-grotesk)]'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de privacidade da Hodle. Saiba como tratamos seus dados pessoais em conformidade com a LGPD (Lei Geral de Proteção de Dados).',
  alternates: {
    canonical: 'https://hodle.com.br/privacidade',
  },
  openGraph: {
    title: 'Política de Privacidade | Hodle',
    description:
      'Saiba como a Hodle trata seus dados pessoais em conformidade com a LGPD.',
    url: 'https://hodle.com.br/privacidade',
    images: ['/og-image-v2.png'],
  },
}

const sections = [
  {
    title: 'Cláusula 1 - Natureza da Plataforma',
    content: (
      <>
        <p className="text-gray-600">
          A Hodle é uma plataforma tecnológica que reúne Pix e dólar digital
          (stablecoins) numa conta só, no site e nos aplicativos para Android e
          iOS (&ldquo;App&rdquo;). Você recebe e paga com Pix, acompanha saldos
          e movimentações e guarda ativos digitais em uma carteira de
          autocustódia. A Hodle não é um banco. As operações em reais e a
          conversão entre reais e ativos digitais são realizadas com parceiros
          regulados.
        </p>
        <p className="text-gray-600 mt-3">
          Nas carteiras de autocustódia do App, a frase de recuperação e as
          chaves privadas são geradas e guardadas apenas no seu aparelho. A
          Hodle guarda no servidor somente os endereços públicos da carteira.
          Por isso, a Hodle não consegue assinar operações em seu nome nem
          recuperar a frase de recuperação se você a perder.
        </p>
        <p className="text-gray-600 mt-3">
          Esta Política deve ser lida em conjunto com os{' '}
          <Link
            href="/termos"
            className="text-foreground underline underline-offset-2 hover:text-gray-600"
          >
            Termos de Uso
          </Link>{' '}
          da Hodle. Ao aceitar esta Política, você consente com o tratamento de
          dados necessário para a operação da plataforma e reconhece que
          parceiros de infraestrutura e de verificação de identidade tratam
          dados segundo as próprias políticas de privacidade.
        </p>
      </>
    ),
  },
  {
    title: 'Cláusula 2 - Legislação Aplicável',
    content: (
      <p className="text-gray-600">
        O tratamento de seus dados pessoais é regido prioritariamente pela Lei
        Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) da República
        Federativa do Brasil. Comprometemo-nos a respeitar os princípios de
        proteção de dados aplicáveis, garantindo transparência, segurança e
        finalidade no tratamento das informações coletadas.
      </p>
    ),
  },
  {
    title: 'Cláusula 3 - Dados Coletados',
    content: (
      <>
        <p className="text-gray-600">
          Para o funcionamento da plataforma, coletamos as categorias de dados
          abaixo. Os dados marcados como opcionais podem ser omitidos sem
          impedir o uso das funções básicas.
        </p>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.1. Conta e acesso
        </h3>
        <ul className="list-disc pl-6 space-y-1 text-gray-600">
          <li>
            <strong>Dados cadastrais:</strong> nome, e-mail, telefone e senha
            (armazenada apenas como hash irreversível). Se você entrar com o
            Google ou com a Apple, recebemos o identificador da conta e o
            e-mail (inclusive o e-mail de retransmissão da Apple, se você o
            escolher).
          </li>
          <li>
            <strong>Códigos de verificação por e-mail:</strong> ao entrar em um
            aparelho novo ou fazer uma operação sensível, enviamos um código
            para o seu e-mail e registramos que ele foi confirmado.
          </li>
          <li>
            <strong>Passkeys:</strong> guardamos a chave pública e o
            identificador da passkey. A chave privada e a biometria (Face ID,
            impressão digital) ficam no seu aparelho e nunca chegam à Hodle.
          </li>
          <li>
            <strong>PIN:</strong> o PIN confirma suas operações. No App, ele
            protege o acesso à carteira no aparelho. Nas carteiras web, ele
            criptografa a chave da carteira antes de ela chegar ao nosso
            servidor.
          </li>
          <li>
            <strong>Questionário de entrada e código de indicação
            (opcionais):</strong> como você conheceu a Hodle, seus interesses e
            o código de quem indicou você.
          </li>
        </ul>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.2. Verificação de identidade (KYC)
        </h3>
        <ul className="list-disc pl-6 space-y-1 text-gray-600">
          <li>
            <strong>Dados pessoais:</strong> nome completo, CPF, data de
            nascimento, nacionalidade, telefone, endereço (inclusive CEP) e
            número do documento.
          </li>
          <li>
            <strong>Fotos do documento:</strong> frente e verso de RG, CNH ou
            outro documento, fotografados com a câmera do aparelho.
          </li>
          <li>
            <strong>Selfie com prova de vida:</strong> uma verificação do rosto
            feita com a câmera, para confirmar que você é a pessoa do
            documento. Esse processamento é biometria facial e é dado pessoal
            sensível.
          </li>
          <li>
            <strong>Resultado da verificação:</strong> status e resultado
            devolvidos pelos parceiros de verificação de identidade.
          </li>
        </ul>
        <p className="text-gray-600 mt-3">
          <strong>Finalidade:</strong> cumprir as obrigações de &ldquo;Conheça
          seu Cliente&rdquo; (KYC), prevenção à lavagem de dinheiro (AML) e
          combate ao financiamento do terrorismo, exigidas dos parceiros
          regulados que operam o Pix e a conversão de moeda. A verificação é
          obrigatória para habilitar essas funções; sem ela, você pode usar
          apenas o que não depende de Pix.
        </p>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.3. Dados financeiros e de operações
        </h3>
        <ul className="list-disc pl-6 space-y-1 text-gray-600">
          <li>
            <strong>Pix:</strong> chaves e códigos Pix dos destinatários que
            você informa, valores, tarifas, cotações e o andamento de cada
            pagamento ou recebimento.
          </li>
          <li>
            <strong>Carteira:</strong> endereços públicos da carteira,
            saldos, histórico de movimentações, trocas entre ativos e
            depósitos de stablecoins.
          </li>
          <li>
            <strong>Identificadores on-chain:</strong> endereços e hashes de
            transações em blockchains públicas.
          </li>
        </ul>
        <p className="text-gray-600 mt-3">
          <strong>Finalidade:</strong> executar suas operações, mostrar saldos
          e histórico, cumprir obrigações legais e prevenir fraudes.
        </p>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.4. Suporte
        </h3>
        <p className="text-gray-600">
          Se você falar com o suporte pelo chat do App (Conta &gt; Ajuda),
          guardamos seu nome, e-mail, o identificador da sua conta e o conteúdo
          das mensagens, para atender você e manter o histórico do
          atendimento. O uso do chat é opcional. Você também pode escrever
          para o e-mail de contato.
        </p>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.5. Dispositivo, atestação antifraude e dados técnicos
        </h3>
        <ul className="list-disc pl-6 space-y-1 text-gray-600">
          <li>
            <strong>Identificador do aparelho:</strong> um código aleatório,
            criado quando o App é instalado, enviado no cadastro e no login
            para reconhecer aparelhos e detectar fraude. Ele não é o
            identificador de publicidade.
          </li>
          <li>
            <strong>Atestação do aparelho:</strong> no cadastro, no login e em
            operações sensíveis, o App usa o Apple App Attest (iOS) ou o Google
            Play Integrity (Android) para provar ao nosso servidor que a
            requisição vem do App original da Hodle, em um aparelho íntegro. A
            Apple ou o Google emitem o comprovante; nós guardamos o
            identificador da chave de atestação e o resultado da verificação.
          </li>
          <li>
            <strong>Dados de log:</strong> endereço IP, tipo de aparelho,
            versão do sistema operacional ou do navegador e registros de erros
            e de segurança.
          </li>
        </ul>
        <p className="text-gray-600 mt-3">
          <strong>Finalidade:</strong> segurança da conta, prevenção a fraude e
          abuso, depuração de erros e desempenho.
        </p>
        <h3 className="font-semibold text-foreground mt-6 mb-2">
          3.6. O que o App não coleta
        </h3>
        <p className="text-gray-600">
          O App não acessa sua localização, seus contatos, sua agenda, suas
          fotos da galeria ou o microfone. A câmera só é usada para fotografar
          o documento e fazer a verificação do rosto. O App não tem anúncios,
          não usa o identificador de publicidade e não rastreia você entre
          apps ou sites de outras empresas.
        </p>
      </>
    ),
  },
  {
    title: 'Cláusula 4 - Uso dos Dados e Bases Legais',
    content: (
      <>
        <p className="text-gray-600 mb-4">Usamos os dados coletados para:</p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>
            <strong>Fornecimento dos serviços:</strong> criar e manter sua
            conta, operar Pix, carteira e trocas, e mostrar saldos e histórico.
            Base legal: execução de contrato.
          </li>
          <li>
            <strong>Segurança e proteção:</strong> autenticar você, validar o
            aparelho e investigar e impedir atividades fraudulentas, ilícitas
            ou não autorizadas. Base legal: legítimo interesse e prevenção à
            fraude.
          </li>
          <li>
            <strong>Conformidade legal:</strong> verificar sua identidade,
            cumprir solicitações de autoridades e normas de prevenção à
            lavagem de dinheiro. Base legal: cumprimento de obrigação legal.
            O tratamento da biometria facial se apoia no cumprimento de
            obrigação legal e na prevenção à fraude e à segurança do titular.
          </li>
          <li>
            <strong>Comunicações:</strong> enviar códigos de verificação,
            notificações legais, atualizações de termos, alertas de segurança e
            suporte por meios eletrônicos. Comunicações de marketing só são
            enviadas com o seu consentimento.
          </li>
          <li>
            <strong>Melhoria do produto:</strong> usar as respostas do
            questionário de entrada para entender como chegamos até você.
            Base legal: legítimo interesse.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cláusula 5 - Compartilhamento com Parceiros',
    content: (
      <>
        <p className="text-gray-600">
          O compartilhamento de dados pessoais e transacionais com parceiros é
          necessário para viabilizar os produtos que você escolhe. Esses
          parceiros são:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600 mt-2">
          <li>
            <strong>Parceiros regulados de Pix e de conversão de moeda:</strong>{' '}
            recebem seus dados de identificação e os dados da operação (valores,
            chaves Pix, endereços) para executar recebimentos, pagamentos e
            conversões.
          </li>
          <li>
            <strong>Parceiros de verificação de identidade:</strong> recebem
            seus dados pessoais, as fotos do documento e a selfie com prova de
            vida para fazer o KYC e devolver o resultado.
          </li>
          <li>
            <strong>Provedores de infraestrutura:</strong> hospedagem, envio de
            e-mails e a ferramenta de atendimento do chat de suporte tratam
            dados em nome da Hodle, apenas para prestar esse serviço.
          </li>
          <li>
            <strong>Google e Apple:</strong> fornecem o login com Google ou
            Apple e a atestação do aparelho (Google Play Integrity e Apple App
            Attest) e distribuem o App nas lojas.
          </li>
        </ul>
        <p className="text-gray-600 mt-3">
          Os parceiros regulados e de verificação tratam os dados como
          controladores independentes, segundo as próprias políticas e a
          regulação a que estão sujeitos. Não vendemos seus dados e não os
          compartilhamos para publicidade.
        </p>
      </>
    ),
  },
  {
    title: 'Cláusula 6 - Dados em Blockchain',
    content: (
      <p className="text-gray-600">
        O Usuário declara estar ciente de que as transações com ativos digitais
        são registradas em blockchains públicas. Por design tecnológico, os
        dados gravados na blockchain (incluindo endereços de carteira e valores
        de transferência) são imutáveis, transparentes e públicos por natureza.
        O exercício de direitos de privacidade, como exclusão ou retificação,
        não é tecnicamente possível em registros on-chain.
      </p>
    ),
  },
  {
    title: 'Cláusula 7 - Hipóteses de Compartilhamento',
    content: (
      <>
        <p className="text-gray-600 mb-4">
          Além do descrito na Cláusula 5, podemos compartilhar dados nas
          seguintes circunstâncias:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>
            Compartilhamos endereços de carteira com provedores de
            infraestrutura e de análise de blockchain para detectar e mitigar
            crimes financeiros, em caso de fundado receio de crime envolvendo
            alguma carteira ou usuário específicos.
          </li>
          <li>
            Para cumprir ordem judicial ou solicitação de autoridade
            competente.
          </li>
          <li>
            A fim de prevenir danos à Empresa ou aos usuários, ou em caso de
            solicitação fundamentada de algum dos nossos parceiros regulados.
          </li>
          <li>
            Em caso de fusão, aquisição ou venda de ativos, os dados podem ser
            transferidos sob os mesmos padrões de privacidade aqui
            estabelecidos.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cláusula 8 - Segurança dos Dados',
    content: (
      <>
        <p className="text-gray-600 mb-4">
          A Hodle utiliza medidas de segurança para proteger a integridade e o
          sigilo dos dados. Nossa arquitetura inclui:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>
            Toda a transmissão entre o App ou o site, a Hodle e os parceiros é
            protegida por criptografia de transporte (TLS). Na maioria dos
            serviços, o App conversa apenas com o servidor da Hodle, e não
            diretamente com os parceiros.
          </li>
          <li>
            <strong>Carteira no App:</strong> a frase de recuperação e as
            chaves privadas são geradas no seu aparelho e guardadas no
            armazenamento seguro do sistema (Keychain no iOS, Keystore no
            Android). Elas não são enviadas à Hodle. O servidor guarda apenas
            os endereços públicos. Se você perder o aparelho e a frase de
            recuperação, a Hodle não consegue recuperar a carteira.
          </li>
          <li>
            <strong>Carteiras web:</strong> a chave da carteira é criptografada
            com o seu PIN antes de ser guardada. A Hodle não possui o PIN e não
            consegue descriptografá-la sozinha.
          </li>
          <li>
            Senhas são armazenadas com funções de hash irreversíveis
            (Argon2id), de modo que, mesmo em caso de vazamento, as senhas
            originais não possam ser recuperadas.
          </li>
          <li>
            A atestação do aparelho e os códigos por e-mail reduzem o risco de
            acesso indevido e de fraude no cadastro e no login.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cláusula 9 - Retenção e Exclusão de Dados',
    content: (
      <>
        <p className="text-gray-600">
          Guardamos os dados enquanto sua conta estiver ativa. Você pode
          excluir a conta no App, em Conta &gt; Excluir conta, ou pela página{' '}
          <Link
            href="/excluir-conta"
            className="text-foreground underline underline-offset-2 hover:text-gray-600"
          >
            hodle.com.br/excluir-conta
          </Link>
          . Ao excluir, apagamos seu perfil, senha, passkeys e sessões, e a
          carteira do App deixa de estar associada à conta.
        </p>
        <p className="text-gray-600 mt-3">
          Os registros de verificação de identidade (KYC) e o histórico de
          transações ficam guardados por 5 anos, como exige a Lei nº
          9.613/1998 (prevenção à lavagem de dinheiro), e não são usados para
          outra finalidade. Os parceiros de verificação e de Pix também podem
          guardar dados pelos prazos que a regulação deles exige. Mensagens do
          suporte e registros de segurança são guardados pelo tempo necessário
          para atender você e para prevenir fraudes.
        </p>
      </>
    ),
  },
  {
    title: 'Cláusula 10 - Direitos do Usuário',
    content: (
      <p className="text-gray-600">
        Garantimos aos usuários o direito de solicitar acesso aos dados
        pessoais que a Empresa possa deter. Conforme a legislação aplicável, o
        usuário possui direito de confirmação, correção e, quando legalmente
        permitido, anonimização ou exclusão de dados desnecessários. As
        solicitações devem ser feitas para{' '}
        <a
          href="mailto:contato@inbox.hodle.com.br"
          className="text-foreground underline underline-offset-2 hover:text-gray-600"
        >
          contato@inbox.hodle.com.br
        </a>
        .
      </p>
    ),
  },
  {
    title: 'Cláusula 11 - Direitos sob a LGPD (Lei nº 13.709/2018)',
    content: (
      <>
        <p className="text-gray-600">
          Nós realizamos o tratamento de seus dados pessoais com base nas
          seguintes hipóteses legais: (i) mediante o seu consentimento (ex:
          comunicações de marketing); (ii) para a execução de contrato ou
          procedimentos preliminares (ex: viabilizar o uso da plataforma);
          (iii) para o cumprimento de obrigação legal (ex: normas de KYC e
          Prevenção à Lavagem de Dinheiro); (iv) para a prevenção à fraude e a
          garantia da segurança do titular nos processos de identificação e
          autenticação; e (v) para atender aos nossos interesses legítimos ou
          de terceiros, desde que seus direitos e liberdades fundamentais
          sejam respeitados.
        </p>
        <p className="text-gray-600 mt-4">
          Nos termos da LGPD, você possui os seguintes direitos:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600 mt-2">
          <li>
            <strong>Confirmação e Acesso:</strong> direito de confirmar a
            existência de tratamento e acessar seus dados.
          </li>
          <li>
            <strong>Correção:</strong> direito de solicitar a correção de dados
            incompletos, inexatos ou desatualizados.
          </li>
          <li>
            <strong>Anonimização ou Eliminação:</strong> direito de solicitar a
            anonimização, bloqueio ou eliminação de dados desnecessários ou
            tratados em desconformidade com a lei.
          </li>
          <li>
            <strong>Portabilidade:</strong> direito de solicitar a portabilidade
            dos dados a outro fornecedor de serviço, observada a regulamentação
            da ANPD.
          </li>
          <li>
            <strong>Revogação do Consentimento:</strong> direito de revogar o
            seu consentimento a qualquer momento e ser informado sobre as
            consequências da negativa.
          </li>
        </ul>
        <p className="text-gray-600 mt-4">
          <strong>Nota sobre Blockchain:</strong> o Usuário reconhece que,
          devido à natureza imutável da tecnologia blockchain, dados registrados
          on-chain (como histórico de transações e endereços de carteira) não
          podem ser excluídos, retificados ou alterados pela Empresa, o que
          limita o exercício de certos direitos de exclusão sobre registros
          públicos e distribuídos.
        </p>
      </>
    ),
  },
  {
    title: 'Cláusula 12 - Comunicações Eletrônicas',
    content: (
      <p className="text-gray-600">
        O usuário concorda expressamente em receber todas as comunicações,
        contratos e notificações legais por meios eletrônicos, incluindo
        atualizações de termos, alertas de segurança e informes de suporte.
      </p>
    ),
  },
  {
    title: 'Cláusula 13 - Transferência de Dados',
    content: (
      <p className="text-gray-600">
        Em caso de fusão, aquisição ou venda de ativos da Hodle, os dados podem
        ser transferidos para a nova entidade sob os mesmos padrões de
        privacidade aqui estabelecidos. Alguns provedores de infraestrutura e
        parceiros podem tratar dados fora do Brasil; nesses casos, adotamos as
        garantias exigidas pela LGPD para a transferência internacional.
      </p>
    ),
  },
  {
    title: 'Cláusula 14 - Menores de Idade',
    content: (
      <p className="text-gray-600">
        A Hodle é destinada a maiores de 18 anos. Não coletamos
        intencionalmente dados de menores de idade. Se identificarmos uma conta
        de menor, ela pode ser encerrada.
      </p>
    ),
  },
  {
    title: 'Cláusula 15 - Alterações desta Política',
    content: (
      <p className="text-gray-600">
        Se realizarmos alterações materiais a esta Política, iremos notificá-lo
        através da plataforma. No entanto, o seu uso continuado dos serviços
        reflete a sua revisão periódica desta Política e de outros termos da
        Empresa, e indica o seu consentimento com os mesmos.
      </p>
    ),
  },
  {
    title: 'Cláusula 16 - Contato e Encarregado (DPO)',
    content: (
      <p className="text-gray-600">
        Se você tiver qualquer dúvida sobre esta Política ou sobre como
        coletamos, usamos ou compartilhamos suas informações, ou quiser exercer
        seus direitos, entre em contato com o nosso encarregado pelo tratamento
        de dados pelo e-mail{' '}
        <a
          href="mailto:contato@inbox.hodle.com.br"
          className="text-foreground underline underline-offset-2 hover:text-gray-600"
        >
          contato@inbox.hodle.com.br
        </a>
        .
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <article className="max-w-[720px] mx-auto px-6 py-20 lg:py-24">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500 mb-5">
            <span className="h-1 w-1 rounded-full bg-foreground" />
            Legal
          </span>
          <h1
            className={`${heading} text-[clamp(2rem,4vw,3.2rem)] font-light text-foreground leading-[1.15] mb-4`}
          >
            Política de Privacidade
          </h1>
          <p className="text-sm text-gray-500">
            Última atualização: 19 de dezembro de 2026
          </p>
        </div>

        <p className="text-[15px] text-gray-600 leading-relaxed mb-12">
          A presente Política de Privacidade (&ldquo;Política&rdquo;) descreve os
          termos e condições sob os quais a HODLE TECNOLOGIA LTDA
          (&ldquo;Hodle&rdquo;, &ldquo;Nós&rdquo;, &ldquo;Empresa&rdquo;),
          controladora dos dados pessoais, pessoa jurídica inscrita no CNPJ sob o nº
          63.673.264/0001-26, com sede na República Federativa do Brasil, trata
          informações e dados em relação à plataforma Hodle, acessível pelo site
          hodle.com.br e pelos aplicativos Hodle para Android e iOS.
        </p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-600 leading-relaxed">
          {sections.map((section) => (
            <section key={section.title}>
              <h2
                className={`${heading} text-xl font-medium text-foreground mb-4`}
              >
                {section.title}
              </h2>
              <div className="text-[15px] leading-relaxed">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </article>
    </div>
  )
}
