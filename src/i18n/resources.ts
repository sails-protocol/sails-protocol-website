import type { Locale } from './content';
import { localize } from './pages';

const repo='https://github.com/sails-protocol/Sails-Protocol';
const docs=repo+'/blob/main/docs/';
const external: Record<string,string> = {
  repo, setup:docs+'GETTING_STARTED.md', guide:docs+'SDK_GUIDE.md',
  example:repo+'/tree/main/examples/simple-wallet',
  walletAdapter:repo+'/tree/main/examples/wallet-integration',
  starter:'https://github.com/sails-protocol/sails-integration-starter',
  paper:docs+'whitepapers/SAILS_PROTOCOL_WHITEPAPER.md',
  technical:docs+'whitepapers/SAILS_TECHNICAL_PAPER.md',
  kernel:docs+'SEMANTIC_KERNEL.md', core:docs+'CORE_ARCHITECTURE.md',
  security:repo+'/blob/main/SECURITY.md', proof:docs+'MAINNET_MULTISIG_PROOF.md',
  maturityReport:repo+'/blob/main/README.md#current-reality-and-maturity',
  stable:docs+'API_STABLE.md', api:docs+'API_REFERENCE.md',
  gen2:docs+'SDK_GEN2_INTEGRATION.md',
  recovery:docs+'GEN2_SPEND_RECONCILIATION_RUNBOOK.md',
  docsIndex:docs+'00-INDEX.md',
};
type Labels=Record<string,Parameters<typeof localize>[0]>;
const names:Labels={
  repo:['Protocol on GitHub','Protocolo no GitHub','Protocolo en GitHub'],
  paper:'Whitepaper', technical:['Technical paper','Documento técnico','Documento técnico'],
  kernel:'Semantic Kernel', core:['Core architecture','Arquitetura do Core','Arquitectura del Core'],
  setup:['Set up a local node','Configurar um nó local','Configurar un nodo local'],
  example:['Historical simple-wallet reference','Referência histórica simple-wallet','Referencia histórica simple-wallet'],
  gen2:['Gen-2 integration guide','Guia de integração Gen-2','Guía de integración Gen-2'],
  recovery:['Reconciliation runbook','Procedimento de reconciliação','Procedimiento de reconciliación'],
  docsIndex:['Documentation index','Índice da documentação','Índice de documentación'],
  walletAdapter:['WalletAdapter example','Exemplo de WalletAdapter','Ejemplo de WalletAdapter'],
  starter:'Integration Starter', api:['API reference','Referência da API','Referencia de la API'],
  guide:['SDK guide','Guia do SDK','Guía del SDK'], stable:['Stable API','API estável','API estable'],
  proof:['Review the test','Consultar o ensaio','Consultar el ensayo'],
  maturityReport:['Read maturity record','Consultar registro de maturidade','Consultar registro de madurez'],
  security:['Report a vulnerability','Relatar vulnerabilidade','Informar de una vulnerabilidad'],
  protocol:['How Sails works','Como o Sails funciona','Cómo funciona Sails'],
  anatomy:['Protocol anatomy','Anatomia do protocolo','Anatomía del protocolo'],
  'sdks/p2p-trading':'P2P Trading SDK', sdks:['SDK family','Família de SDKs','Familia de SDKs'],
  'case-studies':['Case studies','Casos de estudo','Casos de estudio'],
  'case-studies/sails-market':'Sails Market',
  'case-studies/satsails-wallet':'Satsails Wallet',
  'solutions/wallets':['For wallets','Para carteiras','Para billeteras'],
  'solutions/fintechs':['For fintechs','Para fintechs','Para fintechs'],
  'products/sails-market':'Sails Market', 'products/sails-node':'Sails Node',
  'products/sails-node/self-hosting':['Installation guide','Guia de instalação','Guía de instalación'],
  'safety-center':'Safety Center', 'developers/webmcp':'WebMCP',
  'developers/documentation':['Documentation','Documentação','Documentación'],
  'developers/open-extension':'Open Extension', 'explore-ai':['Explore with AI','Explorar com IA','Explorar con IA'],
  developers:['Developers','Desenvolvedores','Desarrolladores'],
  roadmap:'Roadmap', integrations:['Integrations','Integrações','Integraciones']
};
const status:Labels={
  done:['Delivered','Entregue','Entregado'], progress:['In progress','Em progresso','En curso'],
  planned:['Planned','Planejado','Planificado'], published:['Published','Publicado','Publicado'],
  local:['Local development','Desenvolvimento local','Desarrollo local'],
  research:['Under study','Em estudo','En estudio'], test:['Testnet','Rede de testes','Red de pruebas'],
  demo:['Mainnet rehearsal','Ensaio na rede principal','Ensayo en la red principal'],
  experimental:'Experimental', web:'Web', wallet:['Wallet','Carteira','Billetera']
};
export const stage=(key:string,lang:Locale)=>localize(status[key],lang);
export function resource(key:string,lang:Locale,heading=''){
  const anchor = key==='#details';
  const url = external[key] ?? (anchor ? key : `/${lang}/${key}/`);
  const name = anchor ? heading : localize(names[key],lang);
  return {url,name,arrow:anchor ? '↓' : external[key] ? '↗' : '→'};
}
