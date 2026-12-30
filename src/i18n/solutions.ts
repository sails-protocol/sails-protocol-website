import type { Locale } from './content';
import type { Audience } from './audiences';
import { localize } from './pages';

type Translation = Parameters<typeof localize>[0];
interface Solution {
  action:string;
  related:readonly string[];
  title:Translation;
  intro:Translation;
  cta:Translation;
  scenario:Translation;
  steps:readonly (readonly [Translation,Translation])[];
  limit:Translation;
  note:Translation;
}

const pages: Record<Audience,Solution> = {
  wallets: {
    action:'walletAdapter', related:["sdks/p2p-trading","guide","integrations"],
    title:["Offer P2P trading inside your wallet.", "Ofereça negociação P2P na sua carteira.", "Ofrece operaciones P2P en tu billetera."],
    intro:["Give users a way to find offers and agree on a price without leaving your app. The Sails SDK coordinates the trade while your wallet manages keys and asks the user to sign.", "Seus usuários podem encontrar ofertas e combinar o preço sem sair do aplicativo. O SDK do Sails coordena a negociação enquanto sua carteira gerencia as chaves e pede a assinatura do usuário.", "Tus usuarios pueden encontrar ofertas y acordar el precio sin salir de la aplicación. El SDK de Sails coordina la operación mientras tu billetera gestiona las claves y solicita la firma del usuario."],
    cta:["See the WalletAdapter example", "Ver exemplo de WalletAdapter", "Ver ejemplo de WalletAdapter"],
    scenario:["From a bitcoin balance to a sell offer", "Do saldo em bitcoin à oferta de venda", "Del saldo en bitcoin a la oferta de venta"],
    steps:[
      [["Select the asset", "Escolher o ativo", "Elegir el activo"],
       ["Your team chooses which networks, assets and operations to expose. The seller sees only the options the wallet can handle.", "Sua equipe escolhe as redes, os ativos e as operações disponíveis. Quem vende vê apenas as opções que a carteira consegue executar.", "Tu equipo elige las redes, los activos y las operaciones disponibles. Quien vende solo ve las opciones que admite la billetera."]],
      [["Agree on the terms", "Combinar as condições", "Acordar las condiciones"],
       ["The SDK publishes an offer and tracks the agreement. Your own interface shows the amount, payment method and deadline.", "O SDK publica a oferta e acompanha o acordo. A sua interface mostra o valor, o meio de pagamento e o prazo.", "El SDK publica la oferta y sigue el acuerdo. Tu interfaz muestra el importe, el método de pago y el plazo."]],
      [["Sign in the wallet", "Assinar na carteira", "Firmar en la billetera"],
       ["The adapter passes the request to the wallet. The seller reviews the transaction there and decides whether to sign.", "O adaptador encaminha o pedido à carteira. O vendedor confere a transação e decide se quer assinar.", "El adaptador envía la solicitud a la billetera. El vendedor revisa la transacción y decide si la firma."]],
    ],
    limit:["What does the example prove?", "O que o exemplo comprova?", "¿Qué demuestra el ejemplo?"],
    note:["The wallet-integration example documents client-side signing for Bitcoin multisig and SAFE_GUARD_EVM. The historical simple-wallet reference used a different signing model. Check the current Gen-2 guide for each integration.", "O exemplo wallet-integration documenta assinatura no cliente para Bitcoin multisig e SAFE_GUARD_EVM. A referência histórica simple-wallet usava outro modelo de assinatura. Consulte o guia Gen-2 atual para cada integração.", "El ejemplo wallet-integration documenta la firma en el cliente para Bitcoin multifirma y SAFE_GUARD_EVM. La referencia histórica simple-wallet utilizaba otro modelo de firma. Consulta la guía Gen-2 actual para cada integración."]
  },
  fintechs: {
    action:'integrations', related:["products/sails-market","safety-center","sdks/p2p-trading"],
    title:["Bring P2P trading into your platform.", "Integre a compra e venda P2P à sua plataforma.", "Integra la compraventa P2P en tu plataforma."],
    intro:["Start with one market your customers need. Keep your own brand and customer experience while using shared rules for offers, agreements and trade records.", "Comece por um mercado que seus clientes procuram. Preserve a marca e a experiência da sua plataforma e use regras comuns para ofertas, acordos e registros de negociação.", "Empieza por un mercado que tus clientes necesitan. Conserva tu marca y la experiencia de tu plataforma con reglas comunes para ofertas, acuerdos y registros de operaciones."],
    cta:["Check tested integrations", "Consultar integrações testadas", "Consultar integraciones probadas"],
    scenario:["Could you offer bitcoin for local currency?", "Sua plataforma pode oferecer bitcoin por moeda local?", "¿Puedes ofrecer bitcoin por moneda local?"],
    steps:[
      [["Define the route", "Defina a rota", "Define la ruta"],
       ["Choose the currency, payment method, asset and network. Check that the particular combination is supported by your providers and SDK version.", "Escolha a moeda, o meio de pagamento, o ativo e a rede. Confira se os provedores e a versão do SDK aceitam essa combinação.", "Elige la moneda, el método de pago, el activo y la red. Comprueba que los proveedores y la versión del SDK admitan esa combinación."]],
      [["Identify the participants", "Identifique os participantes", "Identifica a los participantes"],
       ["Decide whose offers may appear and who supplies liquidity. Reach depends on eligible counterparties and the access rules of each market.", "Defina quais ofertas podem aparecer e quem fornece liquidez. O alcance depende das contrapartes disponíveis e das regras de acesso de cada mercado.", "Define qué ofertas pueden aparecer y quién aporta liquidez. El alcance depende de las contrapartes disponibles y de las reglas de acceso de cada mercado."]],
      [["Assign responsibilities", "Distribua as responsabilidades", "Asigna responsabilidades"],
       ["Determine who handles local payments, verification, exceptions and support. Test what happens when a payment is reported but the seller has not received it.", "Defina quem cuida do pagamento local, da conferência, das exceções e do atendimento. Teste o caso em que o comprador informa que pagou e o vendedor ainda não recebeu.", "Define quién gestiona el pago local, la verificación, las excepciones y la atención al cliente. Prueba el caso en que el comprador comunica un pago que el vendedor aún no ha recibido."]],
    ],
    limit:["Before opening a market", "Antes de abrir o mercado", "Antes de abrir el mercado"],
    note:["A technical demonstration only covers the tested flow. Assess costs, risk, compliance and partner responsibilities for your route. Managed white-label services are still under study.", "Uma demonstração técnica cobre apenas o fluxo testado. Avalie custos, riscos, conformidade e responsabilidades dos parceiros para a sua rota. Serviços gerenciados com marca própria ainda estão em estudo.", "Una demostración técnica solo cubre el flujo probado. Evalúa costes, riesgos, cumplimiento y responsabilidades de los socios para tu ruta. Los servicios gestionados de marca blanca siguen en estudio."]
  },
  operators: {
    action:'products/sails-node/self-hosting', related:["products/sails-node","example","safety-center"],
    title:["Run a node for your market.", "Opere um nó para o seu mercado.", "Opera un nodo para tu mercado."],
    intro:["A Sails node lets you test how independent applications publish offers and track agreements. Start locally to understand which services you need to run and what each participant controls.", "Com um nó Sails, você pode testar como aplicações independentes publicam ofertas e acompanham acordos. Comece em ambiente local para entender quais serviços operar e o que cada participante controla.", "Con un nodo Sails puedes probar cómo aplicaciones independientes publican ofertas y siguen acuerdos. Empieza en local para entender qué servicios gestionar y qué controla cada participante."],
    cta:["Open installation guide", "Abrir guia de instalação", "Abrir guía de instalación"],
    scenario:["Two participants on one test node", "Dois participantes em um nó de teste", "Dos participantes en un nodo de prueba"],
    steps:[
      [["Prepare the environment", "Prepare o ambiente", "Prepara el entorno"],
       ["Use the repository guide to start the server, Postgres and Redis with Docker. Check the local address before connecting the clients.", "Siga o guia do repositório para iniciar o servidor, o Postgres e o Redis com Docker. Confira o endereço local antes de conectar os clientes.", "Sigue la guía del repositorio para iniciar el servidor, Postgres y Redis con Docker. Comprueba la dirección local antes de conectar los clientes."]],
      [["Follow an offer", "Acompanhe uma oferta", "Sigue una oferta"],
       ["Connect two test clients. Publish an offer as the seller and check which terms the buyer can see and accept.", "Conecte dois clientes de teste. Publique uma oferta como vendedor e veja quais condições o comprador consegue consultar e aceitar.", "Conecta dos clientes de prueba. Publica una oferta como vendedor y comprueba qué condiciones puede consultar y aceptar el comprador."]],
      [["Test recovery", "Teste a retomada", "Prueba la recuperación"],
       ["Interrupt a client during a test trade. Reconnect and check the last recorded event before retrying any action.", "Interrompa a conexão de um cliente durante o teste. Ao reconectar, confira o último evento registrado antes de repetir qualquer ação.", "Interrumpe la conexión de un cliente durante la prueba. Al volver, comprueba el último evento registrado antes de repetir cualquier acción."]],
    ],
    limit:["From local testing to operation", "Do teste local à operação", "De la prueba local a la operación"],
    note:["Running a node gives you operational responsibilities. Review access, backups, monitoring, recovery and signing permissions. A local test establishes neither production readiness nor liquidity across operators.", "Operar um nó exige definir acesso, backups, monitoramento, recuperação e permissões de assinatura. O teste local não comprova prontidão para produção nem liquidez compartilhada entre operadores.", "Operar un nodo exige definir el acceso, las copias de seguridad, la supervisión, la recuperación y los permisos de firma. La prueba local no demuestra disponibilidad para producción ni liquidez compartida entre operadores."]
  },
  developers: {
    action:'starter', related:["developers/documentation","stable","walletAdapter"],
    title:["Build your first P2P integration.", "Crie sua primeira integração P2P.", "Crea tu primera integración P2P."],
    intro:["Use the TypeScript SDK in a separate application. Start with the Next.js example to test both sides of a trade without importing internal protocol code.", "Use o SDK TypeScript em uma aplicação independente. Comece pelo exemplo em Next.js para testar os dois lados de uma negociação usando apenas a API pública.", "Usa el SDK de TypeScript en una aplicación independiente. Empieza por el ejemplo en Next.js para probar ambos lados de una operación con la API pública."],
    cta:["Open Integration Starter", "Abrir Integration Starter", "Abrir Integration Starter"],
    scenario:["From installation to a test trade", "Da instalação à negociação de teste", "De la instalación a la operación de prueba"],
    steps:[
      [["Check the versions", "Confira as versões", "Comprueba las versiones"],
       ["The starter documents @satsails/p2p-trading-sdk 0.2.0. Check the matching schemas and the node version before testing network calls.", "O exemplo usa @satsails/p2p-trading-sdk 0.2.0. Confira os esquemas de dados e a versão do nó antes de testar chamadas de rede.", "El ejemplo usa @satsails/p2p-trading-sdk 0.2.0. Comprueba los esquemas de datos y la versión del nodo antes de probar llamadas de red."]],
      [["Connect a client", "Conecte um cliente", "Conecta un cliente"],
       ["Point SailsClient at a compatible development node. Start with a read request to check the connection.", "Configure o SailsClient para acessar um nó de desenvolvimento compatível. Faça uma consulta de leitura para verificar a conexão.", "Configura SailsClient para acceder a un nodo de desarrollo compatible. Haz una consulta de lectura para comprobar la conexión."]],
      [["Test both roles", "Teste os dois papéis", "Prueba ambos roles"],
       ["Publish an offer as the seller. Find it as the buyer and compare the terms in both clients. Then test a rejection or interruption.", "Publique uma oferta como vendedor. Encontre a oferta como comprador e compare as condições nos dois clientes. Depois, teste uma recusa ou interrupção.", "Publica una oferta como vendedor. Búscala como comprador y compara las condiciones en ambos clientes. Después prueba un rechazo o una interrupción."]],
    ],
    limit:["What to verify next", "O que validar em seguida", "Qué validar después"],
    note:["A successful build verifies that the package works in your project. Check the stable API contract and test your own signing adapter before enabling an operation.", "Uma compilação bem-sucedida confirma que o projeto consegue usar o pacote. Consulte o contrato da API estável e teste o adaptador de assinatura da sua carteira antes de habilitar uma operação.", "Una compilación satisfactoria confirma que el proyecto puede usar el paquete. Consulta el contrato de la API estable y prueba el adaptador de firma de tu billetera antes de habilitar una operación."]
  },
  agents: {
    action:'developers/webmcp', related:["explore-ai","developers/open-extension","proof"],
    title:["Let an agent check what Sails supports.", "Use um agente para consultar o que o Sails oferece.", "Usa un agente para consultar qué admite Sails."],
    intro:["On supported browsers, an assistant can use WebMCP to find official sources and distinguish tested capabilities from plans. This website exposes four experimental read-only tools.", "Em navegadores compatíveis, um assistente pode usar o WebMCP para localizar fontes oficiais e distinguir recursos testados de planos futuros. Este site oferece quatro ferramentas experimentais de leitura.", "En navegadores compatibles, un asistente puede usar WebMCP para encontrar fuentes oficiales y distinguir funciones probadas de planes futuros. Este sitio ofrece cuatro herramientas experimentales de lectura."],
    cta:["Explore WebMCP tools", "Conhecer as ferramentas WebMCP", "Explorar las herramientas WebMCP"],
    scenario:["Was Bitcoin multisig tested?", "O Bitcoin multisig foi testado?", "¿Se probó la multifirma de Bitcoin?"],
    steps:[
      [["Locate the source", "Localizar a fonte", "Localizar la fuente"],
       ["Ask the assistant to find the integrations page using sails.find_resource. The result includes a link you can open yourself.", "Peça ao assistente para localizar a página de integrações com sails.find_resource. O resultado inclui um link que você pode abrir.", "Pide al asistente que localice la página de integraciones con sails.find_resource. El resultado incluye un enlace que puedes abrir."]],
      [["Check the status", "Consultar o estágio", "Consultar el estado"],
       ["Use sails.get_capability_maturity with bitcoin-multisig. The documented case is a small-value demonstration on Bitcoin mainnet.", "Use sails.get_capability_maturity com bitcoin-multisig. O caso documentado é um ensaio de valor reduzido na rede principal do Bitcoin.", "Usa sails.get_capability_maturity con bitcoin-multisig. El caso documentado es un ensayo de bajo importe en la red principal de Bitcoin."]],
      [["Review the evidence", "Revisar as evidências", "Revisar las pruebas"],
       ["Open the report and compare its environment, operation and limitations with your own use case. You can also follow the links manually.", "Abra o relatório e compare o ambiente, a operação e os limites do ensaio com o seu caso. Você também pode consultar os links manualmente.", "Abre el informe y compara el entorno, la operación y los límites del ensayo con tu caso. También puedes consultar los enlaces manualmente."]],
    ],
    limit:["Where permission ends", "Até onde vai a permissão", "Hasta dónde llega el permiso"],
    note:["The tools on this site cannot create orders, sign or move funds. OpenAgents and local analysis with QVAC have different roles. A recommendation grants no permission to act.", "As ferramentas do site não criam ordens, assinam ou movimentam fundos. OpenAgents e a análise local com QVAC têm papéis distintos. Uma recomendação não concede permissão para agir.", "Las herramientas del sitio no crean órdenes, firman ni mueven fondos. OpenAgents y el análisis local con QVAC tienen funciones distintas. Una recomendación no otorga permiso para actuar."]
  },
  traders: {
    action:'products/sails-market', related:["safety-center","case-studies","protocol"],
    title:["Understand a P2P trade before you commit.", "Entenda a troca P2P antes de aceitar uma oferta.", "Entiende el intercambio P2P antes de aceptar una oferta."],
    intro:["Follow a bitcoin purchase in Sails Market, the reference application. See what each participant confirms and when the buyer can verify receipt. This walkthrough uses no real funds.", "Acompanhe uma compra de bitcoin no Sails Market, a aplicação de referência. Veja o que cada pessoa confirma e quando o comprador pode verificar o recebimento. O exemplo não usa fundos reais.", "Sigue una compra de bitcoin en Sails Market, la aplicación de referencia. Descubre qué confirma cada persona y cuándo el comprador puede verificar el cobro. El ejemplo no usa fondos reales."],
    cta:["Follow the example purchase", "Acompanhar a compra simulada", "Seguir la compra simulada"],
    scenario:["Buying bitcoin with local currency", "Compra de bitcoin com moeda local", "Compra de bitcoin con moneda local"],
    steps:[
      [["Compare offers", "Compare as ofertas", "Compara las ofertas"],
       ["Check the amount you will receive, the total price, the payment method and the deadline. Available offers depend on the app and its participants.", "Confira quanto vai receber, o preço total, o meio de pagamento e o prazo. As ofertas disponíveis dependem do aplicativo e de quem participa.", "Comprueba cuánto recibirás, el precio total, el método de pago y el plazo. Las ofertas disponibles dependen de la aplicación y sus participantes."]],
      [["Check the payment status", "Confira a situação do pagamento", "Comprueba el estado del pago"],
       ["In this example the seller locks bitcoin in escrow. The buyer reports payment and the seller checks receipt in their own account.", "Neste exemplo, o vendedor bloqueia o bitcoin em garantia. O comprador informa que pagou e o vendedor confere o recebimento na própria conta.", "En este ejemplo, el vendedor bloquea el bitcoin en garantía. El comprador indica que ha pagado y el vendedor comprueba el cobro en su cuenta."]],
      [["Verify the release", "Verifique a liberação", "Verifica la liberación"],
       ["After both parties authorize release, the buyer checks the transaction in their wallet. A payment notification alone cannot prove that the seller received the money.", "Depois que as partes autorizam a liberação, o comprador verifica a transação na carteira. A notificação de pagamento, por si só, não comprova que o vendedor recebeu o dinheiro.", "Después de que ambas partes autoricen la liberación, el comprador verifica la transacción en su billetera. El aviso de pago por sí solo no demuestra que el vendedor haya recibido el dinero."]],
    ],
    limit:["What if something goes wrong?", "E se algo der errado?", "¿Qué ocurre si algo sale mal?"],
    note:["Keep the order reference and check the support or dispute options in the app you used. This institutional website explains the process and cannot access your orders or release funds.", "Guarde a referência da ordem e consulte as opções de suporte ou disputa no aplicativo usado. Este site institucional explica o processo e não tem acesso às suas ordens nem aos seus fundos.", "Guarda la referencia de la orden y consulta las opciones de soporte o disputa en la aplicación que usaste. Este sitio institucional explica el proceso y no tiene acceso a tus órdenes ni a tus fondos."]
  },
};

export function solutionFor(id:Audience,lang:Locale) {
  const page=pages[id];
  const t=(value:Translation)=>localize(value,lang);
  return {
    title:t(page.title), intro:t(page.intro), scenario:t(page.scenario),
    action:page.action, cta:t(page.cta), related:page.related,
    steps:page.steps.map(([label,body])=>[t(label),t(body)]),
    limit:t(page.limit), note:t(page.note)
  };
}
